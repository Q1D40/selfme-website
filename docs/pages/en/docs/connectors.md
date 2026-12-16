---
description: "Connect GitHub repositories, Tencent Docs or a custom MCP service. Select a connector in chat, verify a read and revoke access."
---

# Connectors

Connectors give SelfMe access to external resources within the permissions you grant. Open **Connectors** in the sidebar and choose the service that holds your material.

- **Repositories, issues or pull requests** — [Connect GitHub](#github) and select repositories.
- **Online documents and spreadsheets** — [Connect Tencent Docs](#tencent). Keep the document link for the conversation.
- **Other services** — Choose **Add connector** if the provider supplies an [MCP endpoint](#prepare).

<GuideShot image="links" alt="Filter by connection state. The control to add another MCP service is at the top right." width="1552" height="642" />

## GitHub {#github}

<GuideShot image="repository" alt="Review the scope, then start the authorization from Connect GitHub." width="1080" height="714" />

1. Open **Connectors → GitHub → Connect GitHub**. Copy the code when prompted and open GitHub authorization. Enter only the code from the connection you just initiated.
2. Check the account and app in your browser. Authorize, return to SelfMe and wait for the check.
3. If repository selection is pending, choose **Choose repositories** and grant SelfMe access to the repositories you need on GitHub. Organization approval may be required.
4. Return to SelfMe, select **Refresh repositories** and check the account and target. Use **Manage repositories** to change the selection.

<GuideShot image="scope" alt="Check the account and full repository name. If a repository is missing, open Manage repositories." width="1080" height="908" />

The built-in connector lists accessible repositories, looks up repository details, reads files and retrieves issues and pull requests individually or as lists. Write access on the account does not imply this connector exposes pushes, merges or issue creation. Other CLI integrations may have different scopes.

## Tencent Docs {#tencent}

1. Open **Connectors → Tencent Docs**, choose **Get token** and check the signed-in browser account.
2. Follow the service instructions. Paste the personal token into the dedicated field in SelfMe, save and check the connection. A document sharing link cannot substitute for the token.
3. Reference Tencent Docs in the composer and provide a test document you can access. Request only the title and a particular paragraph. Compare the returned text.

<GuideShot image="tencent" alt="Use the token controls in the Tencent Docs connection panel. Keep your token in this field only." width="1080" height="648" />

Use **Replace token** after changing accounts or when a token expires. Save and recheck. If access is denied, check document sharing, account identity and service entitlements.

The service can change its tool list. Before writing, confirm the document, operation scope and identity. Test on a copy before changing the original.

## Custom MCP services {#prepare}

MCP is a protocol for exchanging capability information. SelfMe asks the service for available tool names, descriptions and parameters. The custom connector accepts a provider’s **Streamable HTTP endpoint**.

- A homepage, document sharing link, ordinary REST endpoint or model provider URL serves another purpose. Ask for the MCP endpoint.
- If instructions only provide a local process launch command, check whether the provider offers an HTTP service. Keep commands out of the URL field.
- Check the domain and service owner. Remote authenticated connections require HTTPS, with separate handling for loopback addresses. Keep passwords, tokens and keys out of URLs.

### Connect and authorize {#add}

1. Open **Connectors → Add connector**. Enter the server URL and a recognizable name such as “Project library”. The optional purpose can describe the available collection.
2. Select **Test and add**. This contacts the service and lists tools. It may request authorization.
3. When **Authorize in browser** is available, review the account, application and scope on the service page. Return to SelfMe after approval. For token access, choose **Enter access token** and supply only the token issued for this connection.
4. If anonymous access works, check whether the available tools cover your task. Recheck after authorization. Use **Edit connector** and test again when the endpoint, identity or scope changes.

<GuideShot image="new-mcp" alt="The address illustrates the format. Enter the full endpoint from your provider, including its path." width="1040" height="836" />

## Verify a read in a conversation {#check}

Return to the composer and choose **+ → Connectors**. Select the service you connected. Use a non-sensitive resource that you can also open yourself.

<GuideShot image="connect-here" alt="The connector picker distinguishes available services from ones you still need to connect." width="656" height="364" />

For GitHub, specify the full repository name, branch and file path. For Tencent Docs, supply the document link and a heading or cell to look up.

To test the connection itself, request a read through the selected connector only. Ask it to report the error if that fails. This rules out a public page, another integration or a local copy returning the same content.

Check the service, returned object and visible scope in the activity record. Compare the returned text with the source. Connected status and tool count describe discovery. Individual calls may still fail due to permissions, arguments or service availability.

## Common failures {#fail}

| Symptom | Check first |
| --- | --- |
| Cannot list tools | Path, protocol, service startup and network reachability. |
| Browser authorization unfinished | Active page, account and callback. Cancel expired authorization before trying again. |
| Token rejected | Issuing service, expiration and required scope. |
| Tools listed but file unreadable | Identity, sharing permissions, required object identifier and service limits. |

## Disconnect or reauthorize {#revoke}

Disconnecting GitHub clears local sign-in. Disconnecting Tencent Docs clears the saved token on this device. To withdraw remote access, separately review GitHub application authorization, installation scope or Tencent Docs tokens. Reconnect after moving to another device.
