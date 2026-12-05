# OAuth Fieldguide

A working prototype for the Composio APM Integrations take-home. A developer looks up an app and gets a guide on setup effort, provider approval wait, likely blockers, and where an agent helps versus where a person must take over. Unfamiliar apps get a guide generated live from current provider docs.

Live app: https://oauth-fieldguide-virid.vercel.app

## Run it

Static site plus one serverless function (`api/research.js`, Node 22+). No build step.

1. Import the repo into Vercel with the **Other** framework preset, no build command, `.` as output directory. Or locally: `npm install`, then `npx vercel dev`.
2. Set two environment variables (never commit them): `GROQ_API_KEY` (Groq free tier, model `openai/gpt-oss-120b`, with fallback to `llama-3.3-70b-versatile`, `openai/gpt-oss-20b` and `llama-3.1-8b-instant`) and `JINA_API_KEY` (Jina search and reader, free tier). No paid account or card is needed. `GROQ_MODEL` is optional.
3. Open the site. Without the two variables the library still works; live generation returns a clear "not configured" error.

## What it does

- Four prepared guides with different setup shapes: GitHub (self-serve), Slack (setup plus distribution and workspace admin review), Notion (internal vs public integration), Discord (portal setup plus optional bot install).
- Search by app name or website. A known app opens its guide. An unknown app runs the live flow: Jina search, fetch the top pages, ask the model for a guide, then validate it. Guides can be saved in the browser and shared by link (the link carries the guide).
- Evidence rule: a generated guide may only cite URLs that appeared in search results and were fetched successfully. If no source passes, the user sees an error, not a pretend guide. Page text and the entered name or site are treated as untrusted input.

## Key decisions

- **Planning answers first.** Each guide opens with setup effort, provider approval wait, and blockers, because "will this take an hour or weeks" is the question developers cannot answer from docs alone.
- **Provider review and customer admin approval are separate.** A provider can approve an app while a customer workspace admin still controls installs.
- **Ownership is explicit.** Each guide says what an agent can prepare and where a person must choose permissions, handle secrets, or complete review.
- **Evidence and uncertainty are shown.** Generated guides are labeled drafts. Time ranges are planning estimates.
- **Focused scope.** Four varied apps and a working live flow, not a shallow list of 100.
- **Relation to Composio managed auth.** Composio's managed OAuth catalog (https://docs.composio.dev/toolkits/managed-auth) lists toolkits where Composio provides the OAuth app so a developer does not register one. This tool targets the other case: when a developer must register their own OAuth app, it explains the path and the wait.

## Testing and evidence

- Prepared guides were checked against each provider's official documentation. GitHub: up to 10 callback URLs are allowed, as the guide states. Notion: OAuth can start once client credentials and a redirect URI are configured; Marketplace review applies only to optional listing, so the guide treats review as optional.
- Real setup attempt on GitHub: an OAuth app was registered end to end (name, homepage, callback URL). It needed no review and was usable immediately, matching the guide. An agent can complete the form; account sign-in verification is a step the owner completes.
- Live generation was run against apps outside the library (for example Dropbox, Airtable, HubSpot, Discord, Trello, Slack, Mailchimp, Reddit). Eight of nine in the final run returned a sourced guide.
- Where evidence is thin (Slack admin turnaround, Discord verification thresholds), guides give no numbers and say so. Time ranges are planning estimates from documentation and judgment, not timed attempts.

## Reliability of live generation

The function retries across models with backoff, repairs malformed model JSON, limits page text to stay within free-tier token limits, and caches successful guides for 6 hours per warm instance. Failures return a plain "press Generate again" message.

## Limitations and next steps

- Live guides are research drafts. Quality depends on what search returns and on a free-tier model, so check each source link. Free-tier rate limits can occasionally cause a retry.
- Each app reads up to 3 pages of about 2,200 characters.
- No database yet. Saved guides live in browser storage and share links carry the guide data.
- The endpoint is public and uses free-tier quotas; add rate limiting before wider use.
- Next: register test apps for Notion, Slack and Discord, complete a full GitHub authorization, and record measured setup times in the guides.
