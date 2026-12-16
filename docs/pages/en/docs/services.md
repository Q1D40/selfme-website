---
description: "Open and refresh a page, identify its server, start or stop a managed preview and diagnose stale builds and broken links."
---

# Web previews and local servers

A local server can keep running after you close its preview. To reopen the page, stop the server or check which build you’re viewing, expand the preview server details and check the address and status.

## Open and refresh {#open}

Open the page from the delivery or use the preview action in activity details. The built-in preview has its own browsing session. Open externally for browser sign-in, downloads or developer tools.

Check the address and title before trying an interaction. After a redirect, verify the final address. If you sign in, confirm that the next check uses the same window. See [browser controls](./browser.md#choose).

<GuideShot image="service-card" alt="Expand Preview service to see the local address and state. A service managed by SelfMe also has a stop action here." width="1444" height="686" />

## Identify the server owner {#ownership}

| Started by | Where to manage it |
| --- | --- |
| SelfMe’s local static preview | Stop it in service details. Start it again when needed, wait for readiness and open the new address. Relaunching SelfMe leaves old servers stopped |
| A development command from an AI tool | Check the command, working folder, port and readiness output. Manage the process through the tool or task that started it. The details may only report status |
| An external site or your own server | Check the site or original terminal. Opening a page does not grant control of its server |

A service can remain active after the task returns a result. Check for other tabs and people using it before stopping it. A port number alone cannot establish which process is safe to end.

## Loading, connection and stale build issues {#failed}

1. Expand service details. Compare status, address, port and recent output. Resolve compilation or dependency errors before starting another instance.
2. Open the exact URL in an external browser. If both fail, check the service and address. If only the embedded view fails, check sign-in and site restrictions. Refresh or use the external browser.
3. For old content, verify the source directory, build time and version. Refresh after the new build is available. To test a deliverable, launch it from the delivered files.
4. Historical links may expire. Recheck who owns the service and use the latest startup address.

## Hand off a site {#share}

`localhost` and `127.0.0.1` refer to the computer opening the link. For a handoff, include source files, dependency versions, startup commands, configuration names and verification steps. Keep secrets separate. Decide separately where to deploy and who can access it.
