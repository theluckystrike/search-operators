import { describe, expect, it } from 'vitest';
import { App } from 'obsidian-test-mocks/obsidian';
import SearchOperatorsPlugin from '../src/main';
import { needsContent, parseCountSpec, parseQuery, search, type NoteData } from '../src/query';
import manifest from '../manifest.json';

const now = new Date(2026, 9, 10, 12, 0).getTime();

const note = (path: string, links: string[], tags: string[] = [], mtime = now): NoteData => ({
	path,
	ctime: mtime,
	mtime,
	tags,
	links,
	frontmatter: null,
});

const vault: NoteData[] = [
	note('Hub.md', ['Alpha.md', 'Beta.md', 'Gamma.md'], ['moc'], now - 1_000),
	note('Alpha.md', ['Beta.md'], ['project'], now - 2_000),
	note('Beta.md', ['Alpha.md'], ['project'], now - 3_000),
	note('Gamma.md', [], ['note'], now - 4_000),
	note('Orphan.md', [], ['draft'], now - 5_000),
];
// Outgoing link counts: Hub=3, Alpha=1, Beta=1, Gamma=0, Orphan=0
// Incoming backlink counts: Hub=0, Alpha=2 (Hub, Beta), Beta=2 (Hub, Alpha), Gamma=1 (Hub), Orphan=0

describe('parseCountSpec', () => {
	it('parses exact counts, comparisons, and ranges', () => {
		expect(parseCountSpec('0')).toEqual({ min: 0, max: 0 });
		expect(parseCountSpec('5')).toEqual({ min: 5, max: 5 });
		expect(parseCountSpec('>3')).toEqual({ min: 4, max: null });
		expect(parseCountSpec('>=3')).toEqual({ min: 3, max: null });
		expect(parseCountSpec('<3')).toEqual({ min: null, max: 2 });
		expect(parseCountSpec('<=3')).toEqual({ min: null, max: 3 });
		expect(parseCountSpec('1..5')).toEqual({ min: 1, max: 5 });
		expect(parseCountSpec('2..2')).toEqual({ min: 2, max: 2 });
		expect(parseCountSpec('"<2"')).toEqual({ min: null, max: 1 });
	});

	it('rejects invalid counts and reversed ranges', () => {
		expect(typeof parseCountSpec('')).toBe('string');
		expect(typeof parseCountSpec('abc')).toBe('string');
		expect(typeof parseCountSpec('-1')).toBe('string');
		expect(typeof parseCountSpec('1.5')).toBe('string');
		expect(typeof parseCountSpec('>=')).toBe('string');
		expect(parseCountSpec('5..2')).toContain('ends before it starts');
	});
});

describe('links: and backlinks: operators', () => {
	it('filters by exact outgoing link count', () => {
		expect(search(parseQuery('links:0', now), vault, { allowPro: false }).hits.map((h) => h.path)).toEqual(['Gamma.md', 'Orphan.md']);
		expect(search(parseQuery('links:1', now), vault, { allowPro: false }).hits.map((h) => h.path)).toEqual(['Alpha.md', 'Beta.md']);
		expect(search(parseQuery('links:3', now), vault, { allowPro: false }).hits.map((h) => h.path)).toEqual(['Hub.md']);
	});

	it('filters by outgoing link comparisons and ranges', () => {
		expect(search(parseQuery('links:>1', now), vault, { allowPro: false }).hits.map((h) => h.path)).toEqual(['Hub.md']);
		expect(search(parseQuery('links:>=1', now), vault, { allowPro: false }).hits.map((h) => h.path)).toEqual(['Hub.md', 'Alpha.md', 'Beta.md']);
		expect(search(parseQuery('links:<1', now), vault, { allowPro: false }).hits.map((h) => h.path)).toEqual(['Gamma.md', 'Orphan.md']);
		expect(search(parseQuery('links:<=1', now), vault, { allowPro: false }).hits.map((h) => h.path)).toEqual(['Alpha.md', 'Beta.md', 'Gamma.md', 'Orphan.md']);
		expect(search(parseQuery('links:1..3', now), vault, { allowPro: false }).hits.map((h) => h.path)).toEqual(['Hub.md', 'Alpha.md', 'Beta.md']);
		expect(search(parseQuery('links:<0', now), vault, { allowPro: false }).hits).toEqual([]);
	});

	it('filters by incoming backlink count', () => {
		expect(search(parseQuery('backlinks:0', now), vault, { allowPro: false }).hits.map((h) => h.path)).toEqual(['Hub.md', 'Orphan.md']);
		expect(search(parseQuery('backlinks:1', now), vault, { allowPro: false }).hits.map((h) => h.path)).toEqual(['Gamma.md']);
		expect(search(parseQuery('backlinks:>=2', now), vault, { allowPro: false }).hits.map((h) => h.path)).toEqual(['Alpha.md', 'Beta.md']);
		expect(search(parseQuery('backlinks:>2', now), vault, { allowPro: false }).hits).toEqual([]);
		expect(search(parseQuery('backlinks:1..2', now), vault, { allowPro: false }).hits.map((h) => h.path)).toEqual(['Alpha.md', 'Beta.md', 'Gamma.md']);
	});

	it('combines backlinks:0 and links:0 to find isolated orphan notes', () => {
		const r = search(parseQuery('backlinks:0 links:0', now), vault, { allowPro: false });
		expect(r.hits.map((h) => h.path)).toEqual(['Orphan.md']);
		expect(r.errors).toEqual([]);
		expect(r.blocked).toEqual([]);
	});

	it('combines with tag: and Pro NOT / OR operators', () => {
		expect(search(parseQuery('backlinks:0 tag:moc', now), vault, { allowPro: false }).hits.map((h) => h.path)).toEqual(['Hub.md']);
		expect(search(parseQuery('-backlinks:0', now), vault, { allowPro: true }).hits.map((h) => h.path)).toEqual(['Alpha.md', 'Beta.md', 'Gamma.md']);
		expect(search(parseQuery('links:>=3 OR backlinks:1', now), vault, { allowPro: true }).hits.map((h) => h.path)).toEqual(['Hub.md', 'Gamma.md']);
	});

	it('does not require reading note content and reports parse errors cleanly', () => {
		const q = parseQuery('backlinks:0 links:>2', now);
		expect(needsContent(q)).toBe(false);
		expect(q.pro).toEqual([]);

		const badLinks = search(parseQuery('links:many', now), vault, { allowPro: false });
		expect(badLinks.hits).toEqual([]);
		expect(badLinks.errors[0]).toContain('links:');

		const badBacklinks = search(parseQuery('backlinks:5..1', now), vault, { allowPro: false });
		expect(badBacklinks.hits).toEqual([]);
		expect(badBacklinks.errors[0]).toContain('backlinks:');
	});

	it('registers the find-orphans command on the plugin', async () => {
		const app = App.createConfigured__({ files: {} });
		const plugin = new SearchOperatorsPlugin(app as never, manifest as never);
		const commands: Array<{ id: string; name: string }> = [];
		plugin.addCommand = ((cmd: { id: string; name: string }) => {
			commands.push(cmd);
			return cmd;
		}) as never;
		await plugin.onload();
		expect(commands.some((c) => c.id === 'find-orphans')).toBe(true);
		plugin.onunload();
	});
});
