const APPS = {
  github: {
    name: "GitHub", kind: "Developer platform", symbol: "⌘", className: "github",
    difficulty: "Quick setup", level: "low", effort: "15–30 min", wait: "Usually none", tags: "OAuth App",
    summary: "Register an OAuth App, set its callback URL, then request only the access your integration needs.",
    setup: "A standard OAuth App is quick to create. GitHub Apps add fine-grained permissions and installation flows, so choose the product type based on whether you need user-level access or repository installation.",
    steps: [
      "Open your account or organization Settings → Developer settings → OAuth Apps → New OAuth App.",
      "Add a public homepage URL and your application’s Authorization callback URL. You can register up to 10 callback URLs.",
      "Register the app, then copy its Client ID. Generate and store the client secret on your server; never ship it in a browser app.",
      "Implement the authorization code flow with state validation. Use PKCE where supported by your client architecture and request the minimum scopes.",
      "Test with a dedicated account and confirm callback, error handling, token storage, and revocation behavior."
    ],
    blocking: "The callback must exactly match a registered URL. An organization may apply its own access policy. Publishing to GitHub Marketplace is a separate process from creating an OAuth App.",
    effortDetail: "Configuration is short when your callback URL and app purpose are decided. Engineering time depends on your OAuth implementation and security review.",
    where: "Agent can prepare fields, explain OAuth App vs GitHub App, and check docs. A developer must choose permissions, handle client secrets safely, and submit any Marketplace listing.",
    sources: [
      ["Create an OAuth app", "https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/creating-an-oauth-app"],
      ["Authorize OAuth apps", "https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/authorizing-oauth-apps"],
      ["OAuth app troubleshooting", "https://docs.github.com/en/apps/oauth-apps/maintaining-oauth-apps/troubleshooting-oauth-app-access-token-request-errors"]
    ],
    confidence: "Official docs checked · configuration steps verified", review: false
  },
  slack: {
    name: "Slack", kind: "Team collaboration", symbol: "#", className: "slack",
    difficulty: "Review may apply", level: "med", effort: "30–60 min", wait: "Workspace admin review may add days", tags: "Slack App",
    summary: "Configure scopes and a redirect URL. Distribution settings and workspace policies shape whether users can install it.",
    setup: "Creating a Slack app is straightforward; reaching users beyond the development workspace can involve distribution settings and each customer workspace’s app approval policy.",
    steps: [
      "Create an app at api.slack.com/apps, either from scratch or from a manifest.",
      "Under OAuth & Permissions, add the exact Redirect URL used by your integration. Slack compares redirect URLs to those registered for the app.",
      "Add only the bot and user scopes needed by your use case; review the permission list as a product decision.",
      "Install to your development workspace and exercise the OAuth flow. Configure app metadata and distribution when preparing for use outside the development workspace.",
      "Ask the target workspace admin whether app approval is enabled; submit an install request if the workspace requires it."
    ],
    blocking: "App distribution and workspace installation approval are distinct. A workspace admin may need to review or approve an app even after OAuth is configured. Marketplace submission is optional for distributing an app.",
    effortDetail: "Allow roughly 30–60 minutes for first-time setup and test install, excluding implementation. Workspace-specific admin review has no universal SLA.",
    where: "Agent can map the console fields, explain scopes, and prepare an admin request checklist. A human must choose scopes, validate workspace policy, and complete any admin or Marketplace review.",
    sources: [
      ["Slack OAuth & permissions", "https://api.slack.com/authentication/oauth-v2"],
      ["Slack app distribution", "https://api.slack.com/docs/distribution"],
      ["Slack app approval guidance", "https://api.slack.com/help/articles/360001670528-Security-recommendations-for-approving-apps"]
    ],
    confidence: "Official Slack docs checked · admin wait varies by workspace", review: true
  },
  notion: {
    name: "Notion", kind: "Productivity", symbol: "N", className: "notion",
    difficulty: "Quick setup", level: "low", effort: "20–40 min", wait: "None to start OAuth; Marketplace review is optional", tags: "Public integration",
    summary: "Create an internal integration for testing, then switch to a public integration when outside users need to connect.",
    setup: "Notion distinguishes internal integrations for a workspace from public integrations that other workspaces can authorize. Notion’s authorization docs say you can start the OAuth flow as soon as the client credentials and redirect URI are configured, and that Marketplace submission or review is not required for that.",
    steps: [
      "Open My integrations in the Notion developer portal and create an integration. Choose internal for a single workspace or public for customer connections.",
      "Set the integration name, associated workspace, capabilities, and redirect URI in its configuration. Ask only for the capabilities the product uses.",
      "If you want to be listed in Notion’s Marketplace, that submission and its review are separate and optional. Check the current requirements in the portal; this guide has not verified them.",
      "Implement OAuth and have a workspace member explicitly share the relevant pages or databases with the connection.",
      "Test with a separate workspace before inviting customers; verify the integration only sees content shared with it."
    ],
    blocking: "Internal integrations are tied to a workspace. Marketplace listing is a separate step from OAuth setup. Notion content access also depends on which pages users share with the integration.",
    effortDetail: "Internal testing can be completed in under an hour when the redirect URI and permissions are ready. Marketplace review timing, if you choose to list, was not found in the sources checked.",
    where: "Agent can draft metadata, privacy copy checklist, and a least-privilege capability plan. A human must choose scopes, provide accurate policies/contact details, and complete any Marketplace submission.",
    sources: [
      ["Notion authorization", "https://developers.notion.com/docs/authorization"],
      ["Create a public integration", "https://developers.notion.com/docs/create-a-notion-integration"],
      ["Notion integration capabilities", "https://developers.notion.com/reference/capabilities"]
    ],
    confidence: "Official Notion docs checked · corrected 2026-12-05: OAuth does not need review; Marketplace review not verified", review: false
  },
  discord: {
    name: "Discord", kind: "Community platform", symbol: "◉", className: "discord",
    difficulty: "Quick setup", level: "low", effort: "20–40 min", wait: "Usually none for OAuth setup", tags: "Discord App",
    summary: "Create an application in the Developer Portal and configure OAuth2 redirect URLs and scopes.",
    setup: "Discord OAuth2 configuration is available in the Developer Portal. OAuth consent and bot installation are related but separate decisions; permissions for a bot should be kept narrow.",
    steps: [
      "Create an application in the Discord Developer Portal.",
      "In OAuth2 settings, add the exact redirect URL your application will use.",
      "Select the OAuth2 scopes needed for sign-in or API access. Add bot scopes only when your integration needs a bot user.",
      "If adding a bot, review its permissions and generate an install link appropriate to your audience.",
      "Test the authorization flow in a development server and confirm what data and actions each selected scope enables."
    ],
    blocking: "A bot install requires server-level authorization and permissions. For larger or verified bot distribution, Discord’s requirements may change; verify the current Developer Portal guidance before launch.",
    effortDetail: "Console configuration and a test flow generally fit within one work session. Application implementation time is separate.",
    where: "Agent can prepare the redirect URI and scope checklist. A human must choose scopes, test in a server they control, and complete any current bot verification steps.",
    sources: [
      ["Discord OAuth2", "https://discord.com/developers/docs/topics/oauth2"],
      ["Discord application installation", "https://discord.com/developers/docs/resources/application"]
    ],
    confidence: "Official Discord docs checked · verification thresholds need recheck", review: false
  }
};

const savedKey = "fieldguide.saved";
const customKey = "fieldguide.custom";
const APPS_ROOT = Object.keys(APPS);
const restoredCustom = readStorage(customKey, {});
if (restoredCustom && typeof restoredCustom === "object" && !Array.isArray(restoredCustom)) {
  for (const [id, guide] of Object.entries(restoredCustom)) {
    if (id.startsWith("custom-") && isValidGuide(guide)) APPS[id] = guide;
  }
}

const grid = document.querySelector("#app-grid");
const detail = document.querySelector("#guide-detail");
const toast = document.querySelector("#toast");
let saved = readStorage(savedKey, []);
if (!Array.isArray(saved) || saved.some(id => typeof id !== "string")) saved = [];
let currentFilter = "all";

function readStorage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key) || "null") ?? fallback; }
  catch { return fallback; }
}
function writeStorage(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { showToast("Browser storage is unavailable; this guide may not stay saved."); }
}
function isValidGuide(guide) {
  if (!guide || typeof guide !== "object" || Array.isArray(guide) || guide.custom !== true) return false;
  const strings = ["name", "kind", "symbol", "className", "difficulty", "level", "effort", "wait", "tags", "summary", "setup", "blocking", "effortDetail", "where", "confidence"];
  if (!strings.every(key => typeof guide[key] === "string" && guide[key].length <= 1600)) return false;
  if (guide.className !== "custom" || !["low", "med"].includes(guide.level)) return false;
  if (!Array.isArray(guide.steps) || guide.steps.length < 1 || guide.steps.length > 10 || !guide.steps.every(step => typeof step === "string" && step.length <= 1600)) return false;
  if (!Array.isArray(guide.sources) || guide.sources.length < 1 || guide.sources.length > 8 || !guide.sources.every(source => Array.isArray(source) && source.length === 2 && source.every(item => typeof item === "string" && item.length <= 1200))) return false;
  return typeof guide.review === "boolean";
}
function persistCustomGuide(id) {
  if (!APPS[id]?.custom) return;
  const custom = readStorage(customKey, {});
  if (!custom || typeof custom !== "object" || Array.isArray(custom)) return;
  custom[id] = APPS[id];
  writeStorage(customKey, custom);
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
}
function safeHref(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? escapeHtml(url.href) : "#";
  } catch { return "#"; }
}
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2400);
}
function icon(app) {
  return `<span class="app-logo ${escapeHtml(app.className)}">${escapeHtml(app.symbol)}</span>`;
}
function card(app, id) {
  return `<article class="app-card" data-id="${escapeHtml(id)}" tabindex="0" role="button" aria-label="Open ${escapeHtml(app.name)} guide">
    <div class="card-head">${icon(app)}<div><h3>${escapeHtml(app.name)}</h3><small>${escapeHtml(app.kind)}</small></div>
    <span class="difficulty ${escapeHtml(app.level)}">${escapeHtml(app.difficulty)}</span></div>
    <p>${escapeHtml(app.summary)}</p><div class="card-meta"><span>Setup effort</span><b>${escapeHtml(app.effort)}</b></div>
    <div class="card-foot"><span class="card-tag">${escapeHtml(app.tags)}</span><span class="card-arrow">↗</span></div></article>`;
}
function wireCards(container) {
  container.querySelectorAll(".app-card").forEach(cardEl => {
    const open = () => openGuide(cardEl.dataset.id);
    cardEl.onclick = open;
    cardEl.onkeydown = event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); }
    };
  });
}
function drawGrid() {
  const entries = APPS_ROOT.map(id => [id, APPS[id]]);
  grid.innerHTML = entries
    .filter(([, app]) => currentFilter === "all" || (currentFilter === "review" ? app.review : !app.review))
    .map(([id, app]) => card(app, id)).join("");
  wireCards(grid);
  document.querySelector("#side-guides").innerHTML = entries.slice(0, 4)
    .map(([id, app]) => `<button class="side-guide" data-id="${id}">${icon(app)}${escapeHtml(app.name)}</button>`).join("");
  document.querySelectorAll(".side-guide").forEach(button => button.onclick = () => openGuide(button.dataset.id));
}
function guideUrl(id) {
  const params = new URLSearchParams();
  params.set("guide", id);
  if (APPS[id]?.custom) {
    const draft = JSON.stringify(APPS[id]);
    if (draft.length > 7000) return null;
    params.set("draft", draft);
  }
  const url = `${location.href.split("#")[0]}#${params.toString()}`;
  return url.length <= 8000 ? url : null;
}
function openGuide(id, updateHistory = true) {
  const app = APPS[id];
  if (!app) return;
  document.querySelector("#library-view").classList.add("hidden");
  document.querySelector("#generated-view").classList.add("hidden");
  document.querySelector("#guide-view").classList.remove("hidden");
  const sourceLinks = app.sources.map(([name, url]) =>
    `<a href="${safeHref(url)}" target="_blank" rel="noopener">↗ ${escapeHtml(name)}</a>`).join("");
  detail.innerHTML = `
    <div class="guide-title">${icon(app)}<div><div class="section-kicker">${escapeHtml(app.kind.toUpperCase())} · ${escapeHtml(app.tags.toUpperCase())}</div>
    <h2>${escapeHtml(app.name)} OAuth setup guide</h2><p>${escapeHtml(app.summary)}</p></div></div>
    ${app.custom ? '<div class="custom-banner">First-pass draft · provider-specific requirements are unverified. Follow the source links and confirm details in the provider portal before building.</div>' : ""}
    <div class="guide-layout"><div class="guide-main"><div class="estimate-row">
    <div><small>Setup effort</small><b>${escapeHtml(app.effort)}</b></div><div><small>Provider approval</small><b>${escapeHtml(app.wait)}</b></div>
    <div><small>Difficulty</small><b>${escapeHtml(app.difficulty)}</b></div></div>
    <section class="guide-section"><h3><span class="step-num">01</span> The path</h3><p>${escapeHtml(app.setup)}</p></section>
    <section class="guide-section"><h3><span class="step-num">02</span> Work through these steps</h3><ol>${app.steps.map(step => `<li>${escapeHtml(step)}</li>`).join("")}</ol></section>
    <section class="guide-section"><h3><span class="step-num">03</span> Watch for blockers</h3><div class="status-box"><strong>Potential blocker</strong><br>${escapeHtml(app.blocking)}</div></section>
    <section class="guide-section"><h3><span class="step-num">04</span> Plan time &amp; ownership</h3><p>${escapeHtml(app.effortDetail)}</p>
    <div class="status-box"><strong>Where an agent helps — and where you take over</strong><br>${escapeHtml(app.where)}</div></section>
    <section class="guide-section"><h3><span class="step-num">05</span> Sources &amp; confidence</h3><div class="evidence-label">Source links · verify before production</div>
    <div class="source-links">${sourceLinks}</div><div class="source-confidence">✓ ${escapeHtml(app.confidence)}</div></section>
    <div class="guide-actions"><button class="primary-action" id="save-guide">${saved.includes(id) ? "Saved to your guides" : "Save guide"}</button><button class="secondary-action" id="share-guide">Copy share link</button></div></div>
    <aside class="guide-aside"><div class="section-kicker">AT A GLANCE</div>
    <div class="side-stat"><small>Registration</small><strong>${escapeHtml(app.name)} developer portal</strong><p>Start with the official provider docs below.</p></div>
    <div class="side-stat"><small>Approval dependency</small><strong>${app.review ? "Possible review" : "No known OAuth review"}</strong>
    <p>${app.review ? "Ask about provider distribution and customer workspace admin policy." : "Provider setup appears self-serve; customer workspace policy can still apply."}</p></div>
    <div class="side-stat"><small>Evidence status</small><strong>${app.researchBacked ? "Sources retrieved · inspect ownership" : app.custom ? "Needs provider check" : "Official docs linked"}</strong><p>${app.researchBacked ? "Cited URLs were found in search and fetched successfully. Confirm that each source is provider-owned and current." : "Timing is an estimate. Provider review has no guaranteed turnaround unless documented."}</p></div>
    <div class="section-kicker" style="margin-top:17px">SHAREABLE GUIDE</div><div class="share-url" id="share-url"></div></aside></div>`;
  document.querySelector("#share-url").textContent = guideUrl(id) || "This draft is too large to share as a link.";
  document.querySelector("#save-guide").onclick = () => toggleSave(id);
  document.querySelector("#share-guide").onclick = () => copyLink(id);
  const shareUrl = guideUrl(id);
  if (updateHistory && shareUrl && location.hash !== new URL(shareUrl).hash) history.pushState(null, "", shareUrl);
  setActiveNav("library");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function toggleSave(id) {
  persistCustomGuide(id);
  saved = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
  writeStorage(savedKey, saved);
  updateSavedCount();
  document.querySelector("#save-guide").textContent = saved.includes(id) ? "Saved to your guides" : "Save guide";
  drawSaved();
  showToast(saved.includes(id) ? "Guide saved to this browser" : "Guide removed");
}
async function copyLink(id) {
  const url = guideUrl(id);
  if (!url) { showToast("This draft is too large to share as a link."); return; }
  try { await navigator.clipboard.writeText(url); showToast("Share link copied"); }
  catch { showToast("Copy the share link shown in the guide panel."); }
}
function updateSavedCount() {
  document.querySelector("#saved-count").textContent = saved.length;
  document.querySelector("#mobile-saved-count").textContent = saved.length;
}
function drawSaved() {
  const box = document.querySelector("#saved-grid");
  updateSavedCount();
  const guides = saved.filter(id => APPS[id]);
  if (!guides.length) {
    box.innerHTML = '<div class="empty-state"><b>No saved guides yet</b>Open an app guide and save it for quick access.</div>';
    return;
  }
  box.innerHTML = guides.map(id => card(APPS[id], id)).join("");
  wireCards(box);
}
function parseInput(raw) {
  const trimmed = raw.trim();
  const looksLikeUrl = /^https?:\/\//i.test(trimmed) || (!/\s/.test(trimmed) && trimmed.includes("."));
  if (!looksLikeUrl) return { name: trimmed, website: "" };
  try {
    const url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    const name = url.hostname.replace(/^www\./, "").split(".")[0].replace(/[-_]/g, " ").replace(/\b\w/g, ch => ch.toUpperCase());
    return { name, website: url.origin };
  } catch { return { name: trimmed, website: "" }; }
}
async function researchGuide(raw) {
  const parsed = parseInput(raw);
  const response = await fetch("/api/research", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ app: parsed.name, website: parsed.website })
  });
  let payload;
  try { payload = await response.json(); }
  catch { throw new Error("The research service returned an unreadable response."); }
  if (!response.ok) throw new Error(payload.error || "Research failed. Please try again.");
  if (!isValidGuide(payload.guide)) throw new Error("Research completed, but the returned guide was incomplete.");
  const id = `custom-${crypto.randomUUID()}`;
  APPS[id] = payload.guide;
  persistCustomGuide(id);
  return id;
}
function setActiveNav(section) {
  document.querySelector("#nav-library").classList.toggle("active", section === "library");
  document.querySelector("#nav-generated").classList.toggle("active", section === "saved");
  document.querySelector("#mobile-library").classList.toggle("active", section === "library");
  document.querySelector("#mobile-guides").classList.toggle("active", section === "saved");
}
function showLibrary(updateHistory = true) {
  document.querySelector("#guide-view").classList.add("hidden");
  document.querySelector("#generated-view").classList.add("hidden");
  document.querySelector("#library-view").classList.remove("hidden");
  setActiveNav("library");
  if (updateHistory) history.pushState(null, "", location.href.split("#")[0]);
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function showSaved() {
  document.querySelector("#library-view").classList.add("hidden");
  document.querySelector("#guide-view").classList.add("hidden");
  document.querySelector("#generated-view").classList.remove("hidden");
  setActiveNav("saved");
  drawSaved();
}
function restoreRoute() {
  const params = new URLSearchParams(location.hash.slice(1));
  const id = params.get("guide");
  if (id && params.has("draft")) {
    try {
      const guide = JSON.parse(params.get("draft"));
      if (id.startsWith("custom-") && isValidGuide(guide)) {
        APPS[id] = guide;
        persistCustomGuide(id);
      }
    } catch { /* Ignore malformed shared draft and return to the library. */ }
  }
  if (id && APPS[id]) openGuide(id, false);
  else showLibrary(false);
}

drawGrid();
drawSaved();
document.querySelectorAll(".filter").forEach(filter => filter.onclick = () => {
  document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
  filter.classList.add("active");
  currentFilter = filter.dataset.filter;
  drawGrid();
});
document.querySelector("#show-all").onclick = () => {
  currentFilter = "all";
  document.querySelectorAll(".filter").forEach(filter => filter.classList.toggle("active", filter.dataset.filter === "all"));
  drawGrid();
};
document.querySelector("#back-library").onclick = () => showLibrary();
document.querySelector("#nav-library").onclick = () => showLibrary();
document.querySelector("#mobile-library").onclick = () => showLibrary();
document.querySelector("#nav-generated").onclick = showSaved;
document.querySelector("#mobile-guides").onclick = showSaved;
document.querySelector("#learn-estimates").onclick = () => showToast("Provider review and workspace admin wait are separate from setup time.");
document.querySelector("#search-form").onsubmit = event => {
  event.preventDefault();
  const query = document.querySelector("#search-input").value.trim();
  if (!query) return;
  const found = APPS_ROOT.find(id => APPS[id].name.toLowerCase() === query.toLowerCase());
  if (found) openGuide(found);
  else {
    document.querySelector("#app-name").value = query;
    document.querySelector("#generate-dialog").showModal();
  }
};
document.querySelector("#generate-button").onclick = async () => {
  const raw = document.querySelector("#app-name").value.trim();
  if (!raw) { document.querySelector("#app-name").focus(); return; }
  if (raw.length > 200) { showToast("Use an app name or website under 200 characters."); return; }
  const button = document.querySelector("#generate-button");
  const closeButton = document.querySelector("#generate-dialog .dialog-close");
  const status = document.querySelector("#research-status");
  button.disabled = true;
  closeButton.disabled = true;
  status.dataset.state = "loading";
  status.textContent = "Searching provider documentation and checking sources…";
  try {
    const id = await researchGuide(raw);
    document.querySelector("#generate-dialog").close();
    document.querySelector("#app-name").value = "";
    status.textContent = "";
    drawSaved();
    openGuide(id);
  } catch (error) {
    status.dataset.state = "error";
    status.textContent = error.message || "Research failed. Please try again.";
  } finally {
    button.disabled = false;
    closeButton.disabled = false;
  }
};
document.querySelector("#generate-dialog").addEventListener("cancel", event => {
  if (document.querySelector("#generate-button").disabled) event.preventDefault();
});
window.addEventListener("popstate", restoreRoute);
restoreRoute();
