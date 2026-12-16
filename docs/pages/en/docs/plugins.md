---
description: "Plugins group skills, tools and files you often use together. Use a workbench when you need an ordered process, dependencies or expert assignments."
---

# Plugins and shared skills

Plugins group skills, tools and files you often use together. Use a [workbench](./workbenches.md) when you need an ordered process, dependencies or expert assignments.

## Read a plugin card {#inspect}

Find a plugin by category, name or added status. Open **Included methods and tools** and inspect individual skills. Check three things before use.

<GuideShot image="pack" alt="Open a plugin to inspect its methods, tools, version and available actions." width="1680" height="1570" />

- **Added status.** The Added filter tracks installation. Availability also depends on enablement and dependencies.
- **Contents.** Inspect selected skills, tools and files. An operation may require a local program, service or permission.
- **Result.** Reference the plugin with **+ → Plugins** or `@`. Give it a checkable task. Verify which materials and methods it used.

To combine a method and a template, reference the entry in the [skills directory](./skills.md#create) and include the template as a plugin file. Specify which steps use it and how to handle missing fields. Reference the saved plugin in chat and check both requirements.

## Create or copy {#create}

1. Choose **Add plugin → Create manually** or **Create a copy** in the details. Enter a name, purpose and version. The manifest records the version. Maintain it according to your own changes.
2. **Use existing skill** creates a reference. Choose it to share one method across several plugins. You do not need another copy of an existing skill just to include it.
3. Use **New skill** when no suitable method exists. Finish its instructions and apply it to the plugin. Saving the plugin also saves the skill in **Skills** for independent maintenance.
4. Use **Add tool** for available tools and check the paths of included files. Once the form is complete, choose **View manifest**. Verify the name, version, references and resources generated from your choices.
5. Save, check availability in the catalog and try a new input.

<GuideShot image="bundle" alt="Two existing skills are selected. Expand the plugin manifest to review references and version before saving." width="1240" height="1412" />

## Create a skill inside a plugin {#nested}

Write the name, purpose and instructions and choose Apply to plugin. This moves your changes into the plugin draft. Check the skills and manifest, then save the plugin itself. Reusing a suitable skill avoids creating a duplicate.

<GuideShot image="new-in-plugin" alt="Apply to plugin accepts the skill edit. Check the new entry in Skills after saving the entire plugin." width="1240" height="1408" />

## Change shared content {#shared}

Editing a plugin’s references preserves the original skills. To change the method everywhere, edit the original in Skills. For a plugin-specific variation, create a skill copy and replace the reference. Check which skills a copied plugin still shares.

<GuideShot image="follow" alt="Check the plugin name in the composer. To use one skill, go back and pick that skill separately." width="656" height="740" />

## Before removal {#remove}

Read **Where this is used** and the confirmation. You can add a removed built-in plugin again. Keep important content before deleting a custom entry. Removing a plugin and deleting independent skills are separate actions. For an empty plugin, add a skill, tool or file, or confirm removal.

SelfMe’s manifest organizes capabilities here. Plugins native to other CLIs have their own installation and access rules. Check which tools the current task actually calls.
