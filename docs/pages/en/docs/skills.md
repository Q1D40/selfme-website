---
description: "Reference a skill, copy or create one, review SKILL.md and manage its supporting files and dependencies."
---

# Skills and supporting files

A skill saves a method you want to use again. For example, a release check might preserve original row numbers, separate unconfirmed results and use a fixed set of columns. A skill can include the procedure, checks and template.

## Apply a method and check its effect {#use}

<GuideShot image="filters" alt="Search for PDF and check the status and purpose of the matching skill." width="1552" height="642" />

1. Open **Skills**, browse a category or search, and check availability. Inspect the instructions, included files and `SKILL.md` source.
2. Choose **+ → Skills** or search with `@`. Give the task, materials and constraints. A tool may also choose a relevant method based on the task.
3. Try material with a known answer. Look for the required checks and template in the result. A reference shows your selection. Actions and deliverables tell you how it was used.

<GuideShot image="skills-here" alt="Choose a skill from the conversation menu to request a specific method." width="656" height="986" />

Multiple plugins and workbenches can reference the same skill. Using it independently does not require running every plugin that references it.

## Create a skill or copy an existing one {#create}

1. Choose **Add skill → Create manually**, or open a skill and create a copy. Give the copy a distinct name and check referenced files and runtime requirements.
2. Describe when to use it in the purpose field. In the Markdown body, explain inputs, rules, outputs and how to handle missing material. Attach reusable templates or schemas as resources.
3. Switch between editing and preview to check headings, lists and code. Expand the original `SKILL.md` to inspect its header and body. An existing skill may also carry licensing or compatibility details.

<GuideShot image="create-skill" alt="Purpose helps select this skill. The instructions describe what to check, what to deliver and how to handle missing evidence." width="1240" height="984" />

## Start from a skill folder {#folder}

Use the folder option in the new skill editor. Select the directory that directly contains `SKILL.md` with a valid name and description in its header. Loading it replaces unsaved input. Keep any edits you need first. Check the source, relative paths and requirements for tools, scripts and environment.

For skills from another source, verify that required commands and services are available. Saving confirms that SelfMe can accept the files. Try a known input and inspect the actions and result before relying on the method.

## Organize included files {#resources}

Check **Path in package** when adding templates, references or scripts. If you add `assets/release.csv`, name the columns and values the tool should check. Use relative paths and avoid duplicate names, including case-only differences.

- After saving, the skill uses its own copies. Use **Open skill folder** to find them. Later changes to the source files need to be applied to the skill separately.
- For editable text, **Done** returns the file change to the editor. Save the whole skill to persist it. **Cancel** discards that file edit.
- Binary files or text outside UTF-8 may require a file preview or the original app. Saving a script does not install its dependencies.

<GuideShot image="skill-preview" alt="In Preview, check that paths in the text match the included resources. Review the files separately." width="1180" height="696" />

## Edit, disable or remove {#changes}

Check **Where this is used**. The next read picks up the saved changes. Already loaded content remains unchanged. Disabling can temporarily affect dependent items. Enable it again to restore access. Before removing, replace plugin and workbench references and let active tasks finish.

If saving fails, check names, resource paths and sizes. The directory editor reads files up to 16 MB each. Packages also have a 32 MB total limit and file count limits. Inspect a script or executable and its source before allowing execution.
