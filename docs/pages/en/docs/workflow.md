---
description: "The workbench workflow describes inputs, outputs and checks. The conversation records what happened in one run. Compare the two when reviewing delivery."
---

# How workflows check deliverables

The workbench workflow describes inputs, outputs and checks. The conversation records what happened in one run. Compare the two when reviewing delivery.

## Check the scope of this run {#scope}

Open the workbench details and expand its workflow. The scope policy controls how it takes over existing work.

- **Choose stages for each task.** Start from scratch or pick up existing work. For a time change, say which announcements need updating.
- **Run every stage.** Account for every stage. Existing work can supply evidence. Missing inputs keep a stage open.

The denominator in progress counts stages in scope. Stages outside the current scope did not run as part of this assignment. A tool’s temporary plan, number of operations and workflow stages can all have different counts.

<GuideShot image="step" alt="Expand a stage to inspect the inputs, deliverable and completion criteria. The first stage is open here." width="1172" height="796" />

## Check each stage’s delivery criteria {#stage}

Open a stage to see what it needs and what the next stage will receive. When picking up partial work, identify the evidence for earlier results.

| Field | What to verify |
| --- | --- |
| Required inputs | Files, versions, intended users and environment |
| Prerequisites | Upstream revisions and whether an earlier result is still usable |
| Stage output | The file, decision or run result that the next stage can use |
| Completion criteria | Observable success and existing behavior to preserve |
| Verification | How to repeat the check and where to resume after failure |

For development, check file delivery, launch from source and actual behavior separately. For agents, distinguish simulated test replies from live model responses. For research and documentation, check source passages, scope and unverified claims.

## Why a task list and workflow can differ {#progress}

<GuideShot image="flow-receipt" alt="A run in a custom Release readiness workbench. One of three stages is complete. The second names the missing log." width="1456" height="726" />

The counter includes only the three stages in scope. Review later changes is excluded. To unblock stage two, supply the Windows test log from build 318. A passing log from another build would leave this one unverified.

A workbench defines reusable stages. A tool may also supply a list of tasks and steps for the current run. Its length, content and location depend on what the tool reports. Some turns supply only activity records. If a workflow requirement remains open, check the missing evidence even when the task list is complete.

## Unblock a stage {#status}

- **Missing material.** Attach the file, rule or required access information. Identify the version being replaced.
- **Awaiting verification** means a runtime check is missing. Provide a working environment or URL and review the observed result.
- **Needs correction.** Open the check result, locate the discrepancy and request a targeted repair.
- **Needs rechecking.** Identify changes in the source, file or earlier stages. Repeat affected checks.
- **Completed.** Read the evidence and scope. Publishing, paying or submitting still requires a separate decision.

## After editing a workflow {#change}

Saved workflow changes apply the next time you select the custom workbench. Existing conversations retain their workflow. Linked skills and experts update independently. To keep a particular method, save copies of the relevant definitions and select them explicitly. See [edit a workbench](./workbenches.md#create).
