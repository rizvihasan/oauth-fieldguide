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

## What I checked, corrected, and could not verify (2026-12-05)

I fetched the cited official pages and compared them with the guides and with one generated guide.

- **Verified.** GitHub: the docs say you can enter up to 10 callback URLs (matches the guide).
- **Corrected.** Notion: the guide said public integrations need a review and a privacy and support story. Notion's authorization page says you can start OAuth once client credentials and a redirect URI are configured, and that Marketplace submission or review is not required. I rewrote the guide: review is only for optional Marketplace listing, and I could not verify those requirements. The "Review may apply" filter count changed from 2 to 1.
- **Unverified detail in a generated guide.** Linear (generated live): the first run wrote a click path ("Settings, Integrations, OAuth Apps") and a "workspace admin must approve the app" blocker. Linear's OAuth page, as I fetched it, does not state either. A later run cited a separate Linear page titled "Third-Party App Approvals", which I did not open and could not confirm. Treat the approval blocker and the click path as unverified. Different runs gave different details for the same app, which is a real weakness of live generation: the model can add plausible detail the pages do not state.
- **Not verified.** Slack workspace-admin turnaround and Discord verification thresholds. The pages fetched do not state timing or limits, so the guides give no numbers.
- **Real attempt: GitHub (2026-12-05).** I registered a real OAuth app (name, homepage, callback URL) on a personal GitHub account. Sign-in needed the account owner twice (a Google approval and a GitHub Mobile approval on his phone). The registration form took under a minute, needed no review, and the app was live at once. I did not generate a client secret or run a user authorization, so token exchange is untested. This matches the GitHub guide: self-serve, no wait. An agent can fill the form; a person must clear sign-in checks.
- **Not done.** Notion, Slack and Discord apps were not registered (Notion needs another sign-in; Slack and Discord ran out of time). Their time ranges come from docs and judgment.

## Reliability of live generation

Early testing showed about 1 in 3 live requests failing, mostly Groq free-tier rate limits and occasional malformed JSON. The function now retries across models with backoff and honors short `retry-after` hints, repairs trailing commas and control characters in model JSON, reads fewer characters per page to stay under token limits, and caches successful guides in memory for 6 hours (per warm instance). Failures return a plain "press Generate again" message.

Retest on 2026-12-05 against the deployed app, unfamiliar apps, one request each: the first pass with the earlier retry logic succeeded for 7 of 12 (all 5 failures were rate limits from back-to-back requests); after the final changes 8 of 9 fresh apps succeeded (Dropbox, Airtable, HubSpot, Discord, Trello, Slack, Mailchimp, Reddit; Zendesk failed with the retry message). This is a small sample on a shared free quota, so expect occasional failures under load.

## Limitations

- Live generation is a research draft. Its quality depends on what search returns and on a free-tier model, and it can overstate details (see Linear above). Free-tier rate limits mean some requests fail; retrying usually works.
- Only up to 3 pages of about 2,200 characters each are read per app.
- No database. Saved guides live in browser storage; share links carry the guide data.
- The endpoint is public and uses free-tier quotas. Add rate limits before wider use.
- The function cannot prove a source is owned by the provider. Check each link.
- Next step: register test apps for Notion, Slack and Discord, finish a full GitHub authorization, and record real time, fields and blockers, so estimates come from more attempts.
