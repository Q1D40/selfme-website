---
description: "Set up OpenAI API access and desktop permissions. Ask about the screen, work across apps, bring a task back to chat and know when sharing stops."
---

# Awaken (Beta)

Stay in the app you’re using. Awaken can point out a control, explain a page, or follow your instructions to click, drag, type and switch windows. It runs independently of the AI tool you use in chat.

**Hide sensitive windows and notifications first.** OpenAI receives your voice, submitted text and the entire display with the Awaken icon. When the icon moves to another display, sharing moves with it. Muting the microphone leaves screen sharing on.

## Choose the right entry point {#choose}

| Goal | Where to start |
| --- | --- |
| Speak instead of typing a message | Use [dictation](./voice.md) in the chat composer. It transcribes locally and lets you edit before sending. |
| Have the agent in a conversation inspect a window | Use [Computer Use](./computer.md) and review the target and scope of access for that task. |
| Ask about the screen and act on the answer as you work | Open **Awaken** from the sidebar. Continue across apps and change course along the way. |

## Connect your OpenAI project {#key}

1. Open **Settings → Awaken**. Select **Create API key** and choose the OpenAI project that should incur charges. Check that it has credit and access to the required live voice and vision models. You need a separate API key even if you subscribe to ChatGPT or have signed in to a CLI.
2. Paste the complete key in **OpenAI API key** and select **Test & save**. SelfMe sends a preset question and opens a live connection. This test captures no audio or screen content. Once both checks pass, SelfMe encrypts and saves the key on this device.
3. When you see **Connected**, return to the sidebar. The start panel checks local readiness. You don’t need to select **Test connection** every time.

<GuideShot image="awaken-key" alt="The API key field, with links to create a key and check your API balance." width="1572" height="428" />

**Tests can incur charges.** The live connection currently has a 15-second minimum charge. Those seconds count toward the session duration. Vision requests are billed separately. Use **Check API balance** and review usage on the OpenAI platform. [Live session billing](https://developers.openai.com/api/docs/guides/voice-latency-cost?api=live)

End the session before replacing the key. Select **Replace** and test the new key. If it fails, the previous key stays in place. **Remove → Remove key** clears the local credential. Revoke exposed keys on the OpenAI platform too. [Backups](./backup.md) exclude the key.

## Check permissions and start {#start}

Select the eye above Dream near the bottom of the sidebar. **Opening this panel does not start sharing.** Choose **Set up** if the key is missing. Follow the remaining prompts in the panel.

<GuideShot image="awaken-panel" alt="The macOS start panel shows all four checks ready, with Start Awaken at the bottom." width="844" height="788" />

- **Microphone** uses the same permission as dictation. Allow access before starting. You can mute once connected. If the wrong device is selected, [test your microphone](./voice.md#test) first.
- **macOS** requires screen recording and accessibility access. Save your work if macOS asks you to reopen SelfMe. If the switch is on but SelfMe still requests access, [check permissions again](./computer.md#permission).
- **Windows** needs window capture and mouse and keyboard input. Protected system screens and windows at a different privilege level may still be inaccessible.

<GuideShot image="awaken-windows" alt="On Windows, the microphone is on and window capture and mouse and keyboard access are available." width="1572" height="398" />

Once all four checks are ready, finish any active dictation or Computer Use session. Select **Start Awaken**. Click the same button to cancel while connecting. Once connected, the main window hides and the Awaken icon appears at the top of the display. You can still reopen SelfMe from the Dock or taskbar.

## Speak, type or ask for directions {#control}

Try opening a test report with no private data. Say “Point out where to export this report. Don’t click yet.” Check the marker, then add “Open the menu and check the available formats. Don’t export yet.” If Awaken asks which item you mean, answer directly.

- **Speak** when you see **Listening**. Add a detail or correct the request as you go. Actions usually run quietly. Answers appear in bubbles. Ask for a readout if you want to hear one.
- **Type** by clicking the status below the icon. Press Enter or the up arrow button to send. Esc collapses the field. Typing leaves the microphone in its current state.
- **Mute** by opening the text field and selecting the microphone, or using ⌘D or Ctrl+D inside the field. You can keep typing. Turning the microphone back on uses the previously selected input device.

<GuideShot image="awaken-type" alt="Expanded text input with the microphone muted. The arrow submits the request. The close button beside the eye ends the session." width="1280" height="316" />

**Move the icon** horizontally and release to dock it at the left, center or right. On multiple displays, the icon follows the foreground window. Moving the mouse alone won’t change displays. Following pauses while you drag the icon or edit a request. After a full-screen switch, check that the icon is on the intended display.

## Continue from what you see {#continue}

Try “Turn these two test failures into an investigation task. Show me a draft.” Choose **Insert in chat**. SelfMe appends it to the conversation you started from, preserving existing text and attachments. Review it in the composer before sending. Switching conversations cancels insertion so the draft can’t land in the wrong chat.

In other apps, typing and sending are separate actions. For a draft, say “Put this in the message box and leave it unsent.” Check the recipient and text before asking Awaken to send. If delivery is unclear, check the destination before asking again.

## Stop an action, take over or end the session {#stop}

| Goal | What to do |
| --- | --- |
| Stop the current action | During a task, select the square stop button beside the status, or press Esc twice within one second outside the Awaken field. The session stays open. Completed actions remain in effect. |
| Handle a step yourself | When Awaken hands control back to you, audio capture, screen sharing and input pause. Complete the step, follow the resume prompt and check the current screen. Moving the pointer alone doesn’t take over. |
| Stop sharing and leave | Hover over the icon and select the close button at the upper left. The connection ends and the main window returns. Closing an answer bubble only dismisses the answer. |

Locking the screen or putting the computer to sleep ends the session. After three minutes without interaction, the session ends automatically. Select **Stay connected** during the last 30 seconds to keep working. A single session ends just short of an hour. Files already edited, messages sent and drafts inserted into chat remain.

## Adjust speed, shortcuts and preferences {#options}

Go to **Settings → Awaken**. Action speed controls pointer movement and pauses between steps. It has no effect on network or model latency.

<GuideShot image="awaken-options" alt="Balanced action speed, Ctrl+Shift+Space selected for the shortcut and a field for Awaken preferences." width="1572" height="672" />

- **Awaken shortcut** is off by default. Choose Ctrl+Shift+Space or Ctrl+Shift+F8. The shortcut opens the start panel when idle and ends the session when active. If another app uses it, choose the other combination.
- **Personal preferences** apply to Awaken only. Up to 600 characters are sent to OpenAI with requests. Try “Give me one step at a time when guiding me.” Leave out keys, passwords and customer data.

## Troubleshooting {#trouble}

**Ready, but the connection fails.** The panel checks local conditions. Check the error in Settings, your OpenAI project, usage limits, model access and network. Verify that the current key still works before replacing it. Repeated tests can incur charges.

**Awaken can’t hear me.** Check mute and the selected input device. A lost voice connection stops the current action. If text input is available, keep typing or select the microphone to reconnect. Reconnecting won’t replay the last request.

**The screen is out of date or an action stopped midway.** Stop the task. Check that the target is visible on the display with the icon and no dialog covers it. Verify completed steps and ask only for what remains. Complete identity checks and protected system prompts yourself.

**Reporting a problem.** Include your operating system, display count, voice or text input, and the step that failed. Keep API keys, recordings, entire screen captures and transcripts out of public reports. [Privacy and costs](./privacy.md#sharing) · [Get help safely](./support.md)
