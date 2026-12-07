# Plair marketing handoff

Start here in a new Plair Marketing chat. Read this, then `PLAYBOOK.md` and `LOG.md`.

## State on 2026-12-06 (05:25 Oslo)
- **Buffer** (account plaircontact, free plan, 3 channels) is connected to Claude: YouTube "Plair", TikTok "plairbot", Instagram "plaircontact" (business). IDs are in PLAYBOOK.md.
- **This repo** (PlairDiscordbot/plair-media, public) hosts the videos for Buffer (raw.githubusercontent.com links) and the video studio. Claude's GitHub connection is the PlairDiscordbot account (owner keeps it separate from his personal account Norgee on purpose).
- **Video 1** (`videos/2026-12-06-messy-server.mp4`, messy server → /setup → "Done in 9 seconds") is approved and scheduled on all 3 platforms for 2026-12-06 18:00 Oslo.
- **Scheduled tasks** (run in the cloud, PC can be off):
  - "Plair weekly videos": Sundays 09:17 Oslo. Makes the 7 videos for Monday-Sunday, ready by 11:00, sends them for review, schedules only approved ones at 18:00. First run 2026-12-06 (videos for Dec 7-13).
  - "Plair video live update": daily 18:12 Oslo. Tells the owner if today's post went live or failed. Read-only.
- Owner gets notifications in the Claude mobile app and approves there.

## Owner's decisions (from the chat)
- No music at all. Sound effects on every action. No high-pitched sounds (tested: dings/ticks were too shrill, now low).
- Pip has no voice; Pip only talks in text bubbles. AI narrator voices (tts.py, Kokoro) are allowed some days.
- Creative freedom: new styles, Pip replacing the logo at special moments, seasonal themes, engagement hooks.
- Trending in-app sounds were considered and dropped (Buffer can't add them; brand accounts may only use commercial sounds).
- Weekly batch review instead of daily approvals; "video is live" update each day.

## Possible next steps
- After a week or two: check Buffer analytics (get_aggregated_post_metrics) to see which styles work, and adjust the playbook.
- If more than 3 platforms are wanted (e.g. X): Buffer Essentials, about $6/channel/month.

## Update 2026-12-07: next job, look at the real dashboard
- **Week 7-13 Dec** is done: 7 videos approved and scheduled in Buffer at 18:00 Oslo (rows in LOG.md).
- **Owner's new rule:** videos show setup in the Plair dashboard, not slash commands (in PLAYBOOK.md under the owner's preferences). Fri 11 and Sat 12 were remade as `-dash` versions and swapped into their Buffer posts.
- **Open task for a chat in the Claude desktop app** (it can use the built-in browser or Claude in Chrome; the weekly cloud task can't reach the PC):
  1. The owner opens plair.dev/dashboard in the browser (logged in).
  2. Go through the main view + sidebar, templates/setup, giveaways, automod, levels, tickets, welcome, voice rooms.
  3. Write a **"Dashboard reference"** section in PLAYBOOK.md: layout, colours, sidebar/menu names, field labels, button labels. Then commit as "Plair" <plaircontact@gmail.com> and push.
  4. The Sunday task then builds dashboard mockups from that section.
- **Privacy:** this repo is public. Put no server names, member names or IDs in it. Ask the owner before committing any screenshot; a written description is the default.

## Update 2026-12-07 (18:50): dashboard reference written
- The desktop chat went through the real dashboard (logged in, English, v2.2.0) and wrote **"Dashboard reference"** in PLAYBOOK.md: colours, layout, exact sidebar names, field and button labels for Getting started, Insights, Build from template, Tickets, Giveaways, Verification, Welcome, Levels, Voice rooms, Automod, Anti-raid. Written description only, no screenshots, no server/member names or IDs.
- The Sunday task (from 2026-12-13) builds dashboard mockups from that section. The open task above is done.
