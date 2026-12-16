---
description: "Open attachments and results, check supported formats, switch tabs, find text and save a copy."
---

# Preview, find and save files

Open an attachment, file link, change record or deliverable. Check whether you are reading an original, a historical excerpt or a diff. The available actions vary by source.

## Tabs, panel and paths {#tabs}

Open a second file and switch using the tabs. Names take priority. Check the path or version when names match. Use the copy control beside the path or the actions menu to copy the full location.

<GuideShot image="code-tabs" alt="Implementation and test files are open together. Select a tab to switch. Each close button dismisses only that preview." width="960" height="258" />

Drag the divider to resize the panel or use the controls at the top right to enlarge or collapse it. Use the tab list to reach or close tabs that no longer fit. Closing the last tab collapses the panel. Files and running services remain in place.

## Supported previews {#formats}

| Type | Inspect | Check separately |
| --- | --- | --- |
| Text, code, Markdown | Content, line numbers, highlighting and copy controls where available | Excerpts may lack original line numbers. For historical changes, see [diffs](./results.md#compare) |
| PDF, Word documents (DOCX) | Pages, text and paragraph order | Use the original app to verify printing, fonts and tracked changes |
| CSV, TSV, workbooks | Rows, columns and available worksheets | CSV and TSV tables show at most 1,000 rows and 100 columns. Read limits can reduce this further |
| JSON, JSONL, YAML | Records, keys, values and raw text where available | Check encoding and delimiters if the structure looks wrong |
| Images, audio and video | Images and playback | Codec and system support affect playback |
| ZIP | Directory and entries | A listing can be truncated. Inspect individual files to verify contents |
| Web pages and local apps | [Interactive web preview](./services.md) where supported | Confirm the required runtime is active |

## Find text and check the source {#read}

1. Use Find in file, enter a phrase and step through matches. Check the active tab first.
2. If a cell looks wrong, switch to the source and inspect headings, quotes, delimiters and empty values. When the preview shows an excerpt or truncation notice, verify totals against the complete file.
3. [Reference selected text in chat](./composer.md#quote) where available. A specific line or paragraph is easier to revisit than a vague reference to an earlier file.

<GuideShot image="source" alt="Source view shows literal column names and separators. Start here if the table looks wrong." width="960" height="660" />

## More actions and Save As {#save}

Local files may offer system open, reveal in folder, Save As and copy path. Diffs, excerpts or remote pages may offer only reference, copy or open externally.

<GuideShot image="more-file" alt="Save As creates a separate copy. Copying a path gives you a location on this computer." width="376" height="282" />

Reopen a saved copy from its destination before sharing. For a broken link, check for a moved file, a missing temporary directory or a disconnected drive. Attach the new location. Avoid overwriting a file with the same name before locating the original.
