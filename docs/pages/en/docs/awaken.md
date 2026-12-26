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

## Try an on-screen action {#control}

Open a page with a table in Chrome, such as an event schedule. When you see **Listening** at the top of the screen, you can ask for several actions in one request and say where to stop.

> Open print preview and switch to landscape. I want to see if the last column fits. Don’t print yet.

Once the preview updates, check **Layout** on the right and the table on the left. In this example, the entire **Studio** column fits on the page.

<GuideShot image="awaken-preview" alt="Awaken demonstration in Chrome print preview. The pointer is beside Landscape. The square button next to Taking action stops the current task." width="2004" height="1632" />

**Follow up or change course.** Say “Switch back to portrait” to compare the two layouts. You don’t need to describe the page again. You can also change your mind mid-task. Try “Wait, keep it in portrait and just narrow the margins.” To stop immediately, click the square button. Changes already made stay in place.

**Ask for directions.** To operate the control yourself, say “Draw a box around the page orientation setting. Don’t click it.” Hover over the annotation and click the **×** in its upper-right corner to clear it.

<GuideShot image="awaken-mark" alt="The green outline marks the Layout control. The × appears on hover and clears the outline without changing the Portrait setting." width="768" height="380" />

**Questions and replies.** Awaken usually works quietly. Answers appear in a bubble. Say “Read that aloud” for a spoken reply. If Awaken asks which window you mean, name the window or describe what you see. Reply by voice or text. Awaken keeps the remaining steps, so you don’t need to repeat the whole request.

**While a page loads**, Awaken checks the screen again. If a control moves or a click misses, it can look for another route. If it can’t find the target, you can give a hint by voice or text. Awaken won’t automatically repeat a submission when the result is unclear.

## Type, mute or move the icon {#input}

Click the status below the eye, type a request, then press **Enter** or click the up arrow to send. Press **Esc** to collapse the field.

Opening the text field leaves the microphone in its current state. To mute, click the microphone or press **⌘D** (macOS) or **Ctrl+D** (Windows) while the field has focus. **Screen sharing continues while muted.** Unmuting uses the same input device you selected earlier.

<GuideShot image="awaken-type" alt="The crossed-out microphone indicates that the mic is off. The left chevron collapses the field. The × beside the eye ends Awaken." width="1280" height="316" />

If the icon covers something you need, drag it horizontally and release to dock it at the left, center or right. On multiple displays, it follows the foreground window. Moving the mouse alone won’t change displays. Following pauses while you drag the icon or edit a request. After switching full-screen spaces, check which display has the icon.

## Add text to a SelfMe conversation {#continue}

While browsing a page, switching windows or filling out a form, Awaken works in the target app. Ask explicitly when you want something added to a SelfMe chat.

**Preview first.** Suppose you’re developing the schedule page and want your project assistant to fix the print layout.

> The last column should fit in portrait too. Keep the web layout as it is. Draft a task for SelfMe chat and let me review it.

<GuideShot image="awaken-draft" alt="Preview a draft. Insert in chat appends the text to the composer and leaves it unsent." width="1280" height="692" />

Say “Put that in the current chat” or click **Insert in chat**. You can also ask for a revision. To discard the draft, hover over the bubble and click **×**. The preview closes after about 45 seconds without inserting anything.

**Add text directly.** If you know what you want, say “Append this to the current SelfMe chat box. Show the last column in portrait too.” You can leave the SelfMe window hidden. There’s no extra button to click.

Both paths preserve existing text and attachments and **leave the message unsent**. Awaken doesn’t attach screenshots or web files. Switching conversations before insertion cancels the transfer. Return to the original chat to review, attach any materials and send.

When composing a message in another app, you can say “Type it in the message box and leave it unsent.” Specify the recipient and message when you want it sent. If delivery is unclear, check the destination before asking again.

## Stop a task, complete verification or end the session {#stop}

| Goal | Action | Result |
| --- | --- | --- |
| Stop the current task | Click the square button beside the status, or press **Esc** twice within one second outside the Awaken field. | Further actions stop. The session and screen sharing stay active. You can give another instruction. |
| Dismiss an answer | Hover over the answer bubble and click **×**. | The answer closes. Awaken stays active. |
| End Awaken | Hover over the eye and click **×** at the upper left. | Audio capture and screen sharing stop, the connection closes and the main SelfMe window returns. |

**When you need to verify your identity or complete a protected step yourself**, Awaken pauses the microphone, screen sharing and automated actions. Complete that step, hide any sensitive information and click **Continue** at the top. Awaken checks the new screen before resuming any remaining steps it can verify. It won’t repeat an unconfirmed submission.

**When you start using the computer**, moving the pointer alone won’t interrupt Awaken. Typing, dragging or a click that changes the view can stop the current action. Give a new instruction when you’re ready.

Locking the screen or putting the computer to sleep ends the session. After three minutes without interaction, the session ends automatically. Select **Stay connected** during the last 30 seconds to keep working. A single session ends just short of an hour. Ending the session won’t undo edits, recall sent messages or remove drafts you’ve inserted into chat.

## Adjust speed, shortcuts and preferences {#options}

Go to **Settings → Awaken**. Action speed controls pointer movement and pauses between steps. It has no effect on network or model latency.

<GuideShot image="awaken-options" alt="Balanced action speed, Ctrl+Shift+Space selected for the shortcut and a field for Awaken preferences." width="1572" height="672" />

- **Awaken shortcut** is off by default. Choose Ctrl+Shift+Space or Ctrl+Shift+F8. The shortcut opens the start panel when idle and ends the session when active. If another app uses it, choose the other combination.
- **Personal preferences** apply to Awaken only. Up to 600 characters are sent to OpenAI with requests. Try “Give me one step at a time when guiding me.” Leave out keys, passwords and customer data.

## Troubleshooting {#trouble}

**Ready, but the connection fails.** The panel checks local conditions. Check the error in Settings, your OpenAI project, usage limits, model access and network. Verify that the current key still works before replacing it. Repeated tests can incur charges.

**Awaken can’t hear me.** Check mute and the selected input device. A lost voice connection stops the current action. If text input is available, keep typing or select the microphone to reconnect. Reconnecting won’t replay the last request.

**If the screen lags or an action stops**, check the status at the top. If Awaken is listening, give the window name or describe the target. If paused for [personal verification](#stop), complete the check first. If a submission is unconfirmed, check the destination app before trying again.

**Reporting a problem.** Include your operating system, display count, voice or text input, and the step that failed. Keep API keys, recordings, entire screen captures and transcripts out of public reports. [Privacy and costs](./privacy.md#sharing) · [Get help safely](./support.md)
