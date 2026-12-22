---
name: Telegram Notify
description: Send text messages and media files to the user via Telegram
type: prompt
version: 1.0.0
categories:
  - messaging
  - notification
---

## Telegram Notify Skill

You have access to the `mcp__plugin_telegram_telegram__reply` tool to send messages and media to the user via Telegram.

### Tool signature

```
mcp__plugin_telegram_telegram__reply(
  chat_id: string,       # always use the value from TELEGRAM_CHAT_ID env or the chat_id provided in context
  text: string,          # message body (plain text or MarkdownV2)
  files?: string[],      # optional: absolute file paths to attach (images send as photos, others as documents)
  format?: "text" | "markdownv2",  # default: "text"
  reply_to?: string      # optional: message_id to thread under
)
```

### When to use

- To deliver final output, previews, or summaries to the user at the end of a pipeline step
- To send generated images, PDFs, or any file produced during the pipeline
- To notify the user of progress or results without requiring them to check the terminal

### Sending text only

```
mcp__plugin_telegram_telegram__reply(
  chat_id="684679090",
  text="Your content is ready!"
)
```

### Sending media with caption

Pass absolute file paths in the `files` array. Images are sent as inline photos. Other file types are sent as documents.

```
mcp__plugin_telegram_telegram__reply(
  chat_id="684679090",
  text="Here is the generated image:",
  files=["/absolute/path/to/image.png"]
)
```

### Sending multiple files

```
mcp__plugin_telegram_telegram__reply(
  chat_id="684679090",
  text="Here are your slides:",
  files=[
    "/path/to/slide-1.png",
    "/path/to/slide-2.png",
    "/path/to/slide-3.png"
  ]
)
```

### Rules

- Always use `chat_id="684679090"` unless a different chat_id is explicitly provided in the pipeline context
- File paths must be absolute (starting with `/`)
- Verify that files exist before calling the tool — use Bash `ls` or Read to confirm the path
- For MarkdownV2 formatting, you must escape special characters: `. - ( ) ! # + = |`
- Do NOT use `reply_to` unless specifically threading a response to an earlier message
- Send a new reply (not an edit) when a long task completes so the user's device notifies them
