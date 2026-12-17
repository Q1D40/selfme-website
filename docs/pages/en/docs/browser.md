---
description: "Opening a result, looking something up and watching an interaction can involve different browser sessions. A site you are signed into in one window may ask for a login in another."
---

# Web previews and browsers

Opening a result, looking something up and watching an interaction can involve different browser sessions. A site you are signed into in one window may ask for a login in another.

## Pick a browsing environment {#choose}

| Goal | Action | What to expect |
| --- | --- | --- |
| Inspect a delivered page | Select **Open webpage** on the result or **Open preview** in the action record | The in-app preview has its own session. |
| Sign in yourself, download or use browser features | Select **Open in browser** | An external browser opens. Your tool may have no access to your actions there. |
| Check a public source | Send a URL and a question | Work can happen in the background with no visible pointer. |
| Watch an interaction | Ask for a visible browser window and a demonstration | SelfMe-managed automation uses separate browsing data and may need your help to sign in. |

In **Settings → Browser → Preferred browser**, choose Auto or a detected browser. SelfMe passes your browser preference to the tool. Naming a browser in the chat takes priority. Access to an existing window still requires confirmation. A CLI may also use its own browser capabilities. Check the action record to see which route it used.

<GuideShot image="browser-list" alt="Check the browser preference list. The available browsers depend on this computer." width="1428" height="404" />

## Check a web claim {#verify}

For a specific page, include its URL, the version you use and the question to verify. With only keywords, the tool may search before choosing pages.

> Check the requirements for the current version at the linked page. Cite the relevant section, note its update date and separate unreleased changes.

<GuideShot image="browser-use" alt="To specify Browser interaction, choose it from the + menu. Check for the marker at the start of the message, then add the address and permitted actions." width="1488" height="330" />

Use search results to locate a source. Open the original to check its date and scope. Login, scripts or region can change what the tool sees. If needed, provide a redacted screenshot and say when and how you obtained it.

For a login, verify the domain and identify the window first. Complete authentication yourself. Keep passwords, verification codes and browser credentials out of chat. If the tool’s window is unavailable, consider sharing a permitted export.

## Watch, take over and continue {#takeover}

Ask for a visible demonstration to follow actions in a dedicated task window. The SelfMe pointer shows movement and clicks. Background checks usually leave activity records only. When the selected tool uses its own browser, its windows and pointer can differ.

To check a hover effect, specify the target and duration. For example, “Hover over Help for two minutes without clicking.” A single hover can last up to 10 minutes. Expand the activity to see the verified duration.

During a timed hover, you can click a text field to focus it. If you do not type, SelfMe leaves the caret there and checks the hover target again. If the page pointer left the target, the full timer restarts. A covered or replaced control stops the hover.

Typing, pasting, dragging or pressing a button in the task window pauses automation. During repeated clicks, even focusing a text field pauses the sequence to protect your input. Moving the mouse or clicking empty space usually lets the task continue.

When you take over the window, SelfMe stops reading the page and sending input. Back in the same conversation, choose **Resume** to have SelfMe check the page again, or tell it what to do next. It can use the recorded click count to avoid repeating completed actions. Choose **End task** to stop. These controls apply to SelfMe’s dedicated window. An AI tool using its own browser may handle interruptions differently.

## A local page will not open {#service}

[Inspect the preview service](./services.md#ownership) to check its address and owner. For a page that keeps loading, [isolate site, session and build issues](./services.md#failed).
