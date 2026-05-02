# Claude Skills Bundle

A collection of 12 personal-productivity Claude Skills, sanitized for general use. All skills work in Claude.ai (web/desktop/mobile) and Claude Code.

These were originally personal skills used in real daily workflows. They've been scrubbed of personal data and ready for anyone to install and adapt.

---

## What's in here

### Content & writing

- **`content`** — Turn any source material (PDF, email, newsletter, URL, pasted text) into 3–4 finished LinkedIn post drafts. Pairs with `post`.
- **`post`** — Write LinkedIn posts in YOUR voice. *Requires setup:* fill in your voice profile and paste 5 of your real posts before using.
- **`email`** — Draft emails in YOUR voice. *Requires setup:* fill in your voice profile and paste 3–5 real emails before using.
- **`postready`** — End-to-end content pipeline. Runs `content` → `factcheck` → `hatchet` → `ask-hr` automatically and outputs publish-ready posts.
- **`hatchet`** — Trim and tighten any text. No menus, no questions, just cuts and returns the result. Trigger with `/hatchet`.

### Quality / review

- **`factcheck`** — Verify factual claims in any draft via web search. Returns a claim-by-claim ✅/❌ report with sources, suggested fixes, and a publishability rating. Three tiers: Quick / Standard / Deep.
- **`ask-hr`** — Strict corporate-HR review of any content. Flags offensive, exclusionary, or cancel-risk phrasing with severity ratings, fixes, and a full rewrite.

### Thinking & research

- **`brainstorm`** — Conversational thought-partner mode. Steelmans positions, pushes back warmly, asks one good question instead of five rapid-fire ones.
- **`prompt`** — Conversational prompt builder. Asks one question at a time and outputs a finished, ready-to-use prompt at the end.
- **`find-skill`** — Search trusted Claude-skill marketplaces (Anthropic official, claudemarketplaces, skillhub, skillsmp, etc.) for installable skills matching a task.
- **`youtube`** — Find the best YouTube video on any topic. Runs multiple search angles, returns one strong recommendation and 3–4 alternatives. *Requires the Zapier connector with YouTube tools enabled.*

### Productivity

- **`meeting-prep`** — Pre-meeting briefing. Pulls calendar event + attendee email history + open action items + optional web context on attendees' companies. *Requires Google Calendar and Gmail connectors.*

---

## Skills that need setup before they work

Most skills work out of the box. Two need YOU to fill in personal info first — that's the whole point of them being personal-voice skills:

- **`post/SKILL.md`** — Fill in the voice profile section + paste 5 real posts where indicated.
- **`email/SKILL.md`** + **`email/references/samples.md`** — Fill in the voice profile + paste 3–5 real emails.

Until you do this, those two skills will draft generic-sounding content. After you do it, they'll match your actual voice.

---

## Skills that need connectors

- **`youtube`** needs the Zapier connector + YouTube tool enabled.
- **`meeting-prep`** needs Google Calendar + Gmail connectors enabled.
- **`content`** and **`postready`** can optionally use Gmail (to pull your own newsletter as source material).

You can enable connectors in Claude.ai under Settings → Connectors.

---

## How to install

### Claude.ai (web/desktop/mobile)

1. Go to **Settings → Capabilities → Skills** (or wherever skills live in your Claude version).
2. Upload each skill folder one at a time, or zip individual skill folders and upload the zips.

### Claude Code

Drop the skill folders into `~/.claude/skills/` (or your project's `.claude/skills/` for project-scoped skills). Restart Claude Code if it's running.

---

## Skill dependencies

Some skills reference other skills. If you only install one of these, the dependent skill will still work but with reduced functionality:

- `content` reads `post` (for voice) and `factcheck` (for verification)
- `postready` reads `content`, `factcheck`, `hatchet`, and `ask-hr`

If you install just `post`, `email`, `hatchet`, `factcheck`, `ask-hr`, `brainstorm`, `prompt`, `find-skill`, `youtube`, or `meeting-prep` standalone, they'll work fine on their own.

For the full content pipeline (`postready`), install all four: `content`, `post`, `factcheck`, `hatchet`, `ask-hr`.

---

## What was scrubbed

If you're curious what came out: real names, company names, course/product names, a personal newsletter address, real client emails used as samples, and a handful of distinctive turns of phrase from the original author's actual posts. The skill *methodology* — the workflows, decision trees, AI-tells filtering, register handling, formatting rules — is unchanged.

The two voice-tuned skills (`post`, `email`) were converted from "tuned to one specific person" into "template for any person to tune to themselves." Same structure, same logic, but with placeholders where the personal stuff used to live.

---

## License

Released under the MIT License — see the [LICENSE](./LICENSE) file. Short version: use these freely, adapt them, share them, ship them in your own products. No attribution required, but appreciated.
