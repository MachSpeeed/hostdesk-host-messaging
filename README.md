# HostDesk

HostDesk is a small full-stack portfolio project that demonstrates a thoughtful inbox for a fictional vacation host. It is inspired by host messaging and guest-support workflows, but it uses synthetic data and is not affiliated with Airbnb.

## Features

- Search guest threads by name, property, category, or message text.
- Filter conversations by all, needs reply, or archived; track reply status and unread indicators.
- Review a message history alongside reservation context and confirmed property notes.
- Insert an editable reply starter, or request an optional AI-assisted draft.
- Save a reply to the local demo thread; this simulates the host workflow and never sends a real message.
- Responsive inbox layout for desktop and mobile.

## Run locally

Requires Node.js 20 or newer. There are no third-party runtime dependencies.

```bash
npm start
```

Open <http://localhost:3002>.

The sample inbox and starter replies work without an API key. To enable AI draft generation, set the key in the server environment before starting:

```bash
OPENAI_API_KEY=your_key_here npm start
```

You may set `OPENAI_MODEL` to another model available to your API account. API usage may incur charges. Never commit API keys or place them in browser code.

## Responsible AI and privacy

- All guest names, message threads, and reservation details are synthetic.
- AI drafts are editable and require a human action to save to the demo thread. No external message is ever sent.
- The model instructions prohibit inventing amenities, availability, policies, fees, or commitments. Unanswered questions should be checked by the host.
- The browser sends only the selected synthetic thread context to the optional AI route. The server does not store it.
- Search, filtering, starter replies, and status changes run locally in memory.

## Architecture

- `public/app.js`: sample data, thread search and filters, rendering, and reply workflow.
- `server.js`: dependency-free Node HTTP server and server-side OpenAI Responses API request.
- `public/styles.css`: responsive inbox, conversation, and guest context panels.

This project is an independent learning artifact. It does not connect to a booking platform or represent a production host account.
