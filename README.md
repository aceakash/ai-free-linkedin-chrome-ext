# AI-Free LinkedIn

A Chrome extension that hides AI-related posts from your LinkedIn feed so you can focus on the content you actually care about.

It scans each feed post for keywords like AI, ChatGPT, GPT, LLM, machine learning, deep learning, OpenAI, Claude, Copilot, Gemini, and others — and hides any post that matches.

## How to use

1. Clone or download this repo
2. Open `chrome://extensions` in Chrome
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked** and select this folder
5. Open LinkedIn — AI posts will be hidden automatically

## Limitations

- **Keyword-based only** — posts are matched by text content, so it may miss posts that discuss AI without using the tracked keywords, or hide posts that mention a keyword in passing (e.g. someone named Claude)
- **Feed posts only** — does not filter ads, comments, messages, or the notifications tab
- **LinkedIn DOM-dependent** — relies on LinkedIn's current markup (`div.feed-shared-update-v2`); if LinkedIn changes their HTML structure, the extension will need updating
- **No UI** — there is no popup or options page to toggle the extension or customise the keyword list; changes require editing `content.js` directly
