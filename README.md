# Search Operators

Search notes by created and modified date, links to and from a note, tag and path, in a search modal with a preview line for each result.

The core search of Obsidian 1.14 has `file:`, `path:`, `content:`, `tag:`, `line:`, `block:`, `section:`, the task operators and `[property:value]`. It has no operator for the date a note was made or changed, and none for links. Two forum requests ask for these: [Search operators for note creation/modification date](https://forum.obsidian.md/t/search-operators-for-note-creation-modification-date/5289) and [Search operators for links, backlinks, forwardlinks](https://forum.obsidian.md/t/search-operators-for-links-backlinks-forwardlinks/11567). Search Operators adds them in its own modal. It does not change the core search pane.

<img src="https://raw.githubusercontent.com/theluckystrike/search-operators/HEAD/docs/search-operators.gif" alt="Type a query and each operator narrows the list" width="720">

Free searches by dates, links, tags, and paths, with result previews. Pro unlocks all 278+ NoteMods plugins through [$29 lifetime](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) (pay once, own forever) or [$9/mo monthly](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring) (cancel anytime, includes every new Bases and MCP release).

## Quick start

1. Open the command palette and run "Search notes with operators". You can also select the search icon in the ribbon.
2. Type this query.

```text
modified:last-7d
```

3. Read the list. It shows the notes that you changed in the last 7 days, newest first. Use the arrow keys to pick a note, then press Enter to open it.
4. Add an operator to make the list shorter, for example `modified:last-7d linksto:[[Project]]`. Use the name of a note in your vault.

## Features

### Date ranges

`created:` and `modified:` take a day, a month, a year or a range. `created:2026-09-01` finds the notes made on that day. `created:2026-09` finds the notes of that month. `created:2026-09-01..2026-09-30` includes both end days. Put `>`, `>=`, `<` or `<=` in front of a date: `modified:>2026-10-01` means after that day, and `created:<=2025` means in 2025 or before.

The dates are local time. By default they come from the file. If your notes keep the date in a property, such as `created: 2026-09-05`, set that property name in the settings.

<img src="https://raw.githubusercontent.com/theluckystrike/search-operators/HEAD/docs/date-ranges.png" alt="Meetings made in September" width="720">

### Recent notes

`last-7d`, `last-2w`, `last-3m` and `last-1y` count back from now. `today` and `yesterday` work too. `modified:last-7d` lists the notes you changed this week, newest first.

<img src="https://raw.githubusercontent.com/theluckystrike/search-operators/HEAD/docs/recent.png" alt="Notes changed in the last seven days" width="720">

### Links to a note

`linksto:[[Project plan]]` lists the notes that link to Project plan, which is the same list as its backlinks. You can type the name with or without brackets, with a folder, with an alias or with a heading: `linksto:Ana`, `linksto:[[People/Ana|our editor]]`. The plugin finds the note the same way Obsidian resolves a link. If no note has that name, the status line says so.

The command "Find notes that link to the current note" opens the modal with this operator filled in.

<img src="https://raw.githubusercontent.com/theluckystrike/search-operators/HEAD/docs/links-to.png" alt="Notes that link to Project plan" width="720">

### Links from a note

`linkedfrom:[[Project plan]]` lists the notes that Project plan links to. Add more operators to narrow the list: `linkedfrom:[[Project plan]] tag:#person`. The command "Find notes the current note links to" opens the modal with the current note.

<img src="https://raw.githubusercontent.com/theluckystrike/search-operators/HEAD/docs/linked-from.png" alt="Notes that Project plan links to" width="720">

### Link patterns

<img src="https://raw.githubusercontent.com/theluckystrike/search-operators/HEAD/docs/link-patterns.png" alt="Notes that link to any note in the Projects folder" width="720">

Put `*` or `?` in a link target to match a group of notes at once. `linksto:[[Projects/*]]` lists the notes that link to any note in a Projects folder, and `linkedfrom:[[Projects/*]]` lists the notes that the notes in a Projects folder link to. The `*` takes the place of any text and the `?` takes the place of one character. Case does not matter. A pattern matches the path of a note, the end of that path, or the file name, as a link does, so `Projects/*` also finds `Work/Projects/`. For `linksto`, a pattern also matches the link text as written, so a link to a note that does not exist yet still counts, and the search shows no error when no note has the name. This answers forum requests to see what links to a whole folder of notes, not one note at a time.

### Link counts and orphan notes

`links:` filters notes by how many outgoing links they contain, and `backlinks:` filters notes by how many other notes link to them. Use exact numbers (`backlinks:0`), comparisons (`links:>5`, `backlinks:>=2`), or inclusive ranges (`links:1..5`). Combine `backlinks:0 links:0` to find isolated orphan notes with no incoming or outgoing links, or run the "Find orphan notes" command from the command palette. Both operators read from the Obsidian link index without opening note files.

### Words, tags and paths with a preview line

Each plain word must appear in the title, the path or the text of the note. Put a phrase in quotes: `"search modal"`. Use `\"` for a quote inside the phrase. Regular expression characters are literal text. For one word, a note with the word in its title ranks above a note with the word only in its text. Each result shows the path, the created and modified dates, and one line of the note. When you search for words, the line is the first one with a match, and the words are marked.

`tag:project` also finds nested tags such as `#project/search`. `path:meetings` matches any part of the path, and `file:kickoff` matches the file name. `sort:modified`, `sort:created`, `sort:name` and `sort:relevance` change the order.

<img src="https://raw.githubusercontent.com/theluckystrike/search-operators/HEAD/docs/text-preview.png" alt="The word budget in meeting notes" width="720">

### OR, NOT and property operators (Pro)

Put `OR` between two groups to get notes that match either group. Put `-` in front of a word or a filter operator to exclude it (not `sort:`): `path:meetings -tag:finance`. Property operators test frontmatter: `[status]` means the property has a value, `[status:done]` means it holds done, and `[priority:>5]` or `[due:<2026-11-01]` compare numbers or dates. Lists work: `[attendees:Ben]` finds a link to Ben in the attendees list.

Without Pro, a query with these parts lists nothing and the status line names the Pro part. So the list does not ignore the Pro part of your query.

<img src="https://raw.githubusercontent.com/theluckystrike/search-operators/HEAD/docs/pro-or-not.png" alt="OR, NOT and a property operator in one query" width="720">

### Results as a Markdown list (Pro)

Press Ctrl or Cmd + Shift + Enter in the modal. The plugin writes the results into the active note at the cursor, after the selected text if there is a selection, as a list of wiki links with the query above it. If no note is in edit mode, the list goes to the clipboard.

<img src="https://raw.githubusercontent.com/theluckystrike/search-operators/HEAD/docs/pro-list.png" alt="Results written into the weekly review" width="720">

### Saved searches (Pro)

Press Ctrl or Cmd + S in the modal to save the query. The command "Run a saved search" lists them, and the modal opens with the one you pick. The saved searches are plain text in the settings, one per line, so you can edit them there.

<img src="https://raw.githubusercontent.com/theluckystrike/search-operators/HEAD/docs/settings.png" alt="Settings with saved searches" width="720">

## Install

Open Settings, then Community plugins, then Browse, and search for "Search Operators". Select Install, then Enable.

To install by hand, download `main.js`, `manifest.json` and `styles.css` from the latest release into `<vault>/.obsidian/plugins/search-operators/`, then reload community plugins and enable Search Operators.

## Usage

1. Open the command palette and run "Search notes with operators", or select the search icon in the ribbon.
2. Type words and operators. Spaces separate them, and each part must match. With Pro, `OR` between two groups matches either group.
3. Use the arrow keys to pick a note. Enter opens it. Ctrl or Cmd + Enter opens it in a new tab. Ctrl or Cmd + click also opens a result in a new tab.

The line above the results shows the count, or a message when an operator has a problem. A bad date shows the date forms that work. A query with an invalid operator value returns no results. An empty query shows a short list of examples.

Try these starter queries.

- `modified:last-7d tag:#project`: project notes you changed this week.
- `created:2026-10 path:Daily`: daily notes of October.
- `linksto:[[Ana]] created:>2026-09-01`: notes made after 1 September that link to Ana.
- `linkedfrom:[[Reading list]] sort:name`: the notes your reading list links to, by name.

When you open the modal, the plugin reads the notes that changed since the last search and keeps their text in memory. It does not read an unchanged note again. Links come from the link index of Obsidian. It writes nothing to your notes, except when you use the Pro list command.

## Settings

After a minor or major update, this plugin opens one What's new tab in the background. The tab and settings card suggest other NoteMods plugins and Zovo Chat and link to notemods.com for feedback ([privacy](https://notemods.com/privacy/)). The tab sends no data. Turn the tab off in Settings.

| Setting | What it does |
| --- | --- |
| Created date property | The frontmatter property with the date a note was made, for example `created`. Empty means the file creation time. A note without the property uses the file time. File creation times change when you copy or sync a vault, so a property is more reliable. |
| Modified date property | The same for the last change, for example `updated`. |
| Most results | The modal lists at most this many notes, from 20 to 500. The count above the list is the full count. |
| Saved searches (Pro) | One query per line. |

## FAQ

### Does this change the core search?

No. Core search keeps its own syntax. Search Operators is a separate modal with its own commands.

### Why do my created dates look wrong?

Sync tools and copies can reset the file creation time. Put the date in a property and set its name in the settings.

### Can I search inside PDFs or canvas files?

No. Only Markdown notes are searched.

### Does `tag:work` match `#job/work`?

No. It matches `#work` and tags below it, such as `#work/admin`.

### Is there a limit in the free version?

No. Words and the date, link, tag, path, file and sort operators search the full vault. The modal lists up to the number in the "Most results" setting (20 to 500), and the count above the list is the full count.

### How is this different from Omnisearch?

Omnisearch ranks notes by how well their words match, and it has filters for the file type and the path. It has no filter for dates or links. Use Omnisearch to find a note by its words, and Search Operators when you know when you wrote it or what it links to.

### How is this different from Dataview?

Dataview can list notes by date and by link, but you write each query in a code block in a note and it shows the list there. Search Operators is a quick search: you type, you see the list, and you open a note. Nothing goes into your notes.

## Pro

The command "What Pro adds" shows each with a demo.

<img src="https://raw.githubusercontent.com/theluckystrike/search-operators/HEAD/docs/what-pro.png" alt="The What Pro adds window with a Try it demo" width="720">

- Put OR between two groups of terms to find the notes that match either group.
- Put a minus sign before a word or an operator to leave out the notes that match it.
- Property operators find notes by a property value, for example [status:done] or [priority:>5].

Pro also adds these workflow actions.

- Ctrl or Cmd + Shift + Enter writes the results into the open note as a Markdown list of links.
- Ctrl or Cmd + S saves the search, and the command "Run a saved search" runs it again.
- The command "Copy matching note links" copies the matching note paths as a Markdown wikilink list.

Sponsor $29 once or $9 a month. When you have paid $29 in total, Pro stays on.

## NoteMods Pro

One sponsorship activates Pro in this plugin and across every NoteMods plugin. After 150 licenses sold, the founding tier is closed. Pick [$29 lifetime](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time) to pay once and own all 278+ plugins forever before the next tier moves to $49 and then $79, or start with [$9/mo monthly](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring) (cancel anytime) for all 278+ plugins plus every new Bases and MCP release.

| Plan | Price | Included |
| --- | --- | --- |
| Free | $0 | Core features with no account required |
| NoteMods Pro | $29 once or $9 a month (next tier $49, then $79) | All Pro features in this plugin and every NoteMods plugin |

Browse more utilities in [NoteMods tools](https://notemods.com/tools/), explore the [NoteMods starter vault](https://notemods.com/starter-vault/), or use the [quick install guide](https://notemods.com/install-now/) to get set up in minutes.

## Payment, account and network

The core features are free. Pro features need a GitHub Sponsors sponsorship of theluckystrike: $9 a month or more, or $29 once. A total payment of $29 meets the payment requirement for Pro without further payment. Sign-in and the checks below still apply. Your notes stay readable and editable with or without Pro.

[One payment turns on Pro in every NoteMods plugin](https://notemods.com/pro/).

GitHub handles the payment. Sponsor at https://notemods.com/pro/go?p=search-operators&s=readme. You need no account for the free features. Pro needs the GitHub account that sponsors.

Until you select "Sign in with GitHub" in the settings, Search Operators makes no network requests. Sign in uses the GitHub device flow. Search Operators sends its public client ID and the scope `read:user` to `https://github.com/login/device/code` and shows you a code. While you enter the code at https://github.com/login/device, it asks `https://github.com/login/oauth/access_token` every few seconds to check the sign-in status. The scope permits profile reads only. GitHub needs this access to show the sponsorship tier. It grants no repository scope and no write access.

After sign in, Search Operators sends one query to `https://api.github.com/graphql`. It checks if the signed-in account sponsors theluckystrike. It asks for the tier and the total payment to theluckystrike. The plugin reuses a successful check for 7 days. Failed checks can retry after 6 hours. Select Refresh to request an earlier check. It sends no note content, file names or other vault data, and it has no telemetry.

After a successful check, Pro can work offline for up to 14 days. Sign out or a negative sponsorship answer turns Pro off. The plugin stores the GitHub token through the secret storage API of Obsidian. It does not put the token in its saved settings or its local sponsorship data. The local storage of this device keeps your GitHub login, the tier and the time of the last check. Sign out clears the token. You can also revoke the access in your GitHub settings, under Applications.

## Support

Visit the [search-operators plugin page](https://notemods.com/plugins/search-operators/) for documentation and related plugins.

Report bugs and ask for features in the issue tracker of this repository.

```
npm ci
npm run build
npm test
```

## License

MIT

## Community

Questions, bugs or plugin ideas? Talk to me and other Obsidian users in [Zovo Chat](https://t.me/+k2MM-BIc7SQ5OWM0) on Telegram. It has a topic for these plugins. You can also open an issue here.

## 30-second workflow quickstart

1. Enable Search Operators in Obsidian Community plugins and run "Search notes with operators" from the command palette (or click the search icon in the ribbon).
2. Type a date or link query such as `modified:last-7d` or `linksto:[[Project plan]] tag:#work` to narrow your vault with live preview lines.
3. Press Enter to open the highlighted note, or press Ctrl or Cmd + Enter to open it in a new tab.

## Free and Pro comparison

| Feature | Free | NoteMods Pro ($29 once or $9 monthly) |
| --- | --- | --- |
| Core plugin workflow | Included | Included |
| Saved presets and Pro options | Limited | Included across all 278+ NoteMods plugins |
| Activation method | None needed | Instant GitHub sign-in with no license keys |
| Obsidian Starter Vaults | [35 free Starter Vaults](https://notemods.com/starter-vault/) | [35 free Starter Vaults](https://notemods.com/starter-vault/) |

- [Get $29 lifetime Pro (pay once, own forever)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690565&frequency=one-time)
- [Start $9/mo monthly Pro (cancel anytime)](https://github.com/sponsors/theluckystrike/sponsorships?sponsor=theluckystrike&tier_id=690564&frequency=recurring)
- [Try 60 free Obsidian browser tools](https://notemods.com/tools/)
- [Download 35 Obsidian Starter Vaults](https://notemods.com/starter-vault/)

## Need a custom Obsidian plugin for work

If your team needs a custom search or vault workflow built for your workspace, you can request custom work through [NoteMods Custom](https://notemods.com/custom/) on GitHub. Options cover a $199 tweak, a $999 custom sprint, and a $9,999 same-day dedicated build. For full access to existing plugins, [NoteMods Pro](https://notemods.com/pro/) is available at $9/mo monthly or $29 lifetime.
