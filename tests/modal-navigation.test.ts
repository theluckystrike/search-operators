import { expect, it, vi } from 'vitest';
import { Keymap, type App } from 'obsidian';
import { OperatorSearchModal } from '../src/modal';
import type SearchOperatorsPlugin from '../src/main';
import type { Hit } from '../src/query';
it('uses the platform modifier to open a clicked result in a tab', () => {
	const openPath = vi.fn();
	const receiver = { plugin: { openPath } } as unknown as OperatorSearchModal;
	const hit = { path: 'Note.md' } as Hit;
	const modifier = vi.spyOn(Keymap, 'isModEvent');
	modifier.mockReturnValue(true);
	OperatorSearchModal.prototype.onChooseSuggestion.call(receiver, hit, new MouseEvent('click', { metaKey: true }));
	expect(openPath).toHaveBeenLastCalledWith('Note.md', true);
	modifier.mockReturnValue(false);
	OperatorSearchModal.prototype.onChooseSuggestion.call(receiver, hit, new MouseEvent('click'));
	expect(openPath).toHaveBeenLastCalledWith('Note.md', false);
	modifier.mockRestore();
});

it('skips input dispatch when the modal closes before notes finish loading', async () => {
	let resolveLoad!: (count: number) => void;
	const loadNotes = vi.fn(() => new Promise<number>((resolve) => {
		resolveLoad = resolve;
	}));
	const plugin = { loadNotes } as unknown as SearchOperatorsPlugin;
	const modal = new OperatorSearchModal({} as App, plugin, 'modified:last-7d');
	const dispatchSpy = vi.spyOn(modal.inputEl, 'dispatchEvent');
	modal.onOpen();
	modal.onClose();
	resolveLoad(3);
	await Promise.resolve();
	await Promise.resolve();
	expect(dispatchSpy).not.toHaveBeenCalled();
});

it('sets accessible input label and live status attributes on the search modal', () => {
	const plugin = { loadNotes: vi.fn(() => Promise.resolve(0)) } as unknown as SearchOperatorsPlugin;
	const modal = new OperatorSearchModal({} as App, plugin);
	expect(modal.inputEl.getAttribute('aria-label')).toBe('Search notes with operators');
	const status = modal.resultContainerEl.previousElementSibling;
	expect(status?.classList.contains('search-operators-status')).toBe(true);
	expect(status?.getAttribute('role')).toBe('status');
	expect(status?.getAttribute('aria-live')).toBe('polite');
	expect(status?.getAttribute('aria-atomic')).toBe('true');
});
