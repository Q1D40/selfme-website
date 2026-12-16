---
description: "Choose what to check, inspect reproduction evidence, select fixes and verify the outcome."
---

# Inspect a result, fix issues and retest

Start a review from a deliverable to check whether someone can complete an action. Collect evidence first or allow fixes and retesting within an explicit scope.

## Start a review {#once}

1. Use the review action beside a supported page, app, file or folder, or identify the exact target in chat. For a page, check [server status](./services.md#ownership).
2. Specify the starting point, steps and expected outcome. For sign-in, writes or submissions, agree on an appropriate account and boundaries. Keep steps that cannot run marked as unverified.
3. Choose **Confirm before making changes** or **Fix and verify automatically**. Pick confirmation to inspect findings before committing to fixes. Automatic handling applies only to the approved scope for this review. [Permissions](./approvals.md) still apply.

<GuideShot image="check-choice" alt="Use the arrow beside Review deliverable to choose whether to review findings before the tool starts editing." width="866" height="542" />

## Reproduced issues, suggestions and new needs {#evidence}

| Finding | What to check |
| --- | --- |
| Reproduced issue | Steps, version, expected result and observation. Code inspection alone leaves UI behavior unverified |
| Process improvement | Where work repeats, which step would disappear and what existing behavior could change |
| New capability | Which goal or source supports it, what is inferred and how to test its value |
| Missing check | Identify the missing permission, runtime, URL or input and supply it before retrying |

Follow **Related feature** into the [outline](./outline.md#ask) when available. Check the revision and linked items and return to the finding. Decide whether a change in direction is warranted before accepting a suggestion.

## Fix only selected issues {#fix}

<GuideShot image="check-review" alt="Expand the evidence to compare steps, expectation and observation. The checkboxes determine which issues to address." width="1464" height="546" />

Select issues and check the count before starting the fix and recheck. Unselected findings stay on record. If evidence is stale, the target changed or work falls outside the allowed scope, verify it again before authorizing a fix.

Inspection, repair and verification run separately. Read-only inspection identifies issues. The repair stage needs permission to edit. A fresh verification checks affected actions. Review the evidence for each item. A successful file write alone cannot establish that an issue is resolved.

<GuideShot image="after-check" alt="Open the finding after verification. The list stayed empty after the old request completed in all three attempts." width="1472" height="566" />

## Failure, pause or recurrence {#retry}

Check which stage failed. After a pause during repair, inspect existing changes and continue the unfinished work. After a restart, check the actual state before repeating external actions. Compare the earlier steps and version with the latest outcome. Use the original record to investigate a recurring issue.

## When to enable continuous improvement {#enable}

To repeat a check after a new delivery or a change to the material, [enable continuous improvement](./continuous.md#enable) for the project. Confirming one review does not enroll the project.
