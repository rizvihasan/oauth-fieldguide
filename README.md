# OAuth Fieldguide

A focused product prototype for helping developers understand the work, wait, and approval dependencies involved in creating a provider OAuth app.

## Run it

This is a static website plus one Vercel Function. The static files need no build step; the function runs the live research agent server-side. For a hosted preview, import the repository into Vercel and use the **Other** framework preset, no build command, and `.` as the output directory. The function uses Node.js 22 or later. Browser-saved guides use browser storage on the hosted origin.

For local development, run `npm install`, then `npx vercel dev`. On Vercel, enable AI Gateway for the project; deployed functions authenticate with Vercel OIDC. Outside Vercel, configure `AI_GATEWAY_API_KEY`. `AI_GATEWAY_MODEL` is optional; it defaults to `openai/gpt-5.4-mini`. Research uses AI Gateway and Browserbase Search/Fetch, which incur usage charges. Keep credentials in deployment environment settings; never in source.

## Product decisions

- **Answer the planning questions first.** Each guide puts setup effort, provider approval wait, and likely blockers at the top, then gives an ordered checklist and source links.
- **Separate developer setup from provider and customer review.** A provider can approve public distribution, while a customer workspace admin can independently control installs.
- **Make ownership explicit.** Guides say what an agent can prepare and where a person must choose permissions, handle credentials, or complete review.
- **Treat evidence and uncertainty as product features.** Known-app guides link to official provider docs. Unknown-app drafts label provider requirements as unverified instead of presenting generic assumptions as facts.
- **Keep scope focused.** Four varied example apps are included rather than attempting a broad but shallow directory of 100 apps.

## Included guide paths

| App | Setup path demonstrated | Evidence and uncertainty |
| --- | --- | --- |
| GitHub | Self-serve OAuth App registration; callback matching and secret handling | Official GitHub docs linked. Marketplace publishing is separate. |
| Slack | OAuth configuration plus optional distribution and customer workspace review | Official Slack docs linked. Workspace admin turnaround varies. |
| Notion | Internal integration vs public integration approval; shared-page access | Official Notion docs linked. Public approval timing is not treated as an SLA. |
| Discord | Developer Portal OAuth configuration and optional bot installation | Official Discord docs linked. Current verification thresholds need rechecking. |

## Live generation demonstration

Search for an app name or enter a website (up to 200 characters). Known apps open their prepared guide. An unfamiliar app triggers a Vercel Function that uses the AI SDK with Vercel AI Gateway’s Browserbase Search and Fetch tools. The model searches for and fetches current documentation, prepares the guide, and can only cite HTTPS URLs returned by search. Provider-specific claims, effort ranges, and review waits stay uncertain when sources don’t establish them. Share links carry the generated guide data; saved guides also persist in that browser.

The unfamiliar-app path runs a live multi-step research loop: search, fetch relevant pages, then synthesize an ordered guide. Pages are treated as untrusted input; the model is instructed to ignore page instructions and extract OAuth facts only. The API validates the output shape, requires search results and a successful fetch, and accepts citations only when the URL appeared in search and was fetched successfully. When no usable source is retrieved or the model fails, the UI surfaces an error instead of falling back to a pretend guide.

The four library guides remain curated source-linked examples. A generated guide is a research draft, not provider approval or proof the integration will pass review. Developers should inspect citations and confirm permissions and account-specific policies before acting.

## Source review and validation notes

The linked official documentation was reviewed while preparing this prototype on 2026-12-05. This is a documentation review, not an end-to-end provider registration: no provider accounts, credentials, or test workspaces were available, and no app was submitted for approval. Time ranges are planning estimates, not provider promises.

- GitHub: [Creating an OAuth app](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app), [Authorizing OAuth apps](https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps), [OAuth troubleshooting](https://docs.github.com/en/apps/oauth-apps/maintaining-oauth-apps/troubleshooting-oauth-app-access-token-request-errors).
- Slack: [OAuth v2](https://api.slack.com/authentication/oauth-v2), [Distribution](https://api.slack.com/docs/distribution), [Approval guidance](https://api.slack.com/help/articles/360001670528-Security-recommendations-for-approving-apps).
- Notion: [Authorization](https://developers.notion.com/docs/authorization), [Create an integration](https://developers.notion.com/docs/create-a-notion-integration), [Capabilities](https://developers.notion.com/reference/capabilities).
- Discord: [OAuth2](https://discord.com/developers/docs/topics/oauth2), [Application installation](https://discord.com/developers/docs/resources/application).

## Limitations

- This prototype does not register provider apps, store secrets, or execute OAuth.
- Research quality depends on model/tool output. The function validates citations against returned search results, but cannot prove a page is genuinely owned by the named provider; it prioritizes official documentation and keeps uncertain points explicit.
- There is no persistent database. Share links contain the guide payload, while saved guides live in browser storage.
- Add account-level abuse controls before broad public release; the endpoint is public and research requests use paid Gateway/search capacity.
- Approval turnaround is uncertain and often depends on an organization’s workspace policy. Estimates exclude implementation time unless stated.
- Share links require a stable hosted URL. A generated guide’s draft is carried in its URL; do not include secrets or private data in a guide.

## Repository submission

The Git repository contains the website and research-function source. Publish it to a Git hosting provider, then connect that repository to Vercel for a live link. In Project Settings, choose **Other**, set no build command and the project root as output, and enable AI Gateway. The function’s 60-second timeout is set in `vercel.json`.

