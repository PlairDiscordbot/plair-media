# Plair daily video playbook

Every day one short vertical video about Plair goes to YouTube Shorts, TikTok and Instagram Reels through Buffer.
The owner approves each video before it is scheduled. Nothing is posted without an explicit "yes" from the owner in chat.

## Weekly flow (every Sunday, done by 11:00 Oslo)
One video per day, Monday to Sunday, posted at 18:00 Oslo. All 7 are made in one batch on Sunday morning.
0. **Check last week's numbers first.** Buffer `list_posts` (status sent, `includeMetrics: true`) for every post since the last batch. Per video and platform, note views, average watch time (sec) vs. video length, likes, comments. Metrics lag up to 24 h, so ignore posts younger than a day. Add a dated block to "What the numbers say" below (keep only the last 4 weeks), then let it shape this week's 7 videos: more of what held attention, less of what didn't. If 3+ TikTok videos in a row sit at 0 views after a day, tell the owner (he may need to check the video banner / Account status in the TikTok app).
1. Make 7 videos for the coming Monday-Sunday (see "Making a video"). Each a different concept/style, none already in `LOG.md`. Skip any date that already has a row in LOG.md.
2. Push each mp4 as `videos/YYYY-MM-DD-<slug>.mp4` (date = the day it will post) and its page as `studio/videos/YYYY-MM-DD-<slug>.html`.
3. Send all 7 to the owner (SendUserFile) with a numbered list: day, concept, caption, YouTube title. Push notification: "This week's 7 videos are ready". Ask the owner to go through them and say yes / what to change per video.
4. Schedule only the videos the owner approves: 3 Buffer posts each, `mode: customScheduled`, `dueAt: <its day>T18:00:00+01:00` (+02:00 in summer time; check get_account currentTime).
   Change requests: change, re-push, re-send that video, ask again. Unapproved videos are not posted.
5. Add a row per video to `LOG.md` (date, slug, concept, style, status).

A separate daily task at about 18:12 checks Buffer and tells the owner when that day's video went live (or failed).

## What the numbers say (update every Sunday)
**2026-12-27 (Dec 20-26, "Max's Server" story week):**
- Story episodes held attention best so far: TikTok 585-785 views on Ep 1-5 with average watch 4.0-4.1 s on four of them (Ep 4 Christmas Eve: 718 views but 2.5 s). Ep 6 (282) was under a day old.
- YouTube: Ep 2 "troll spammed my server" 1,068; the other episodes 38-129. Dec 18 "POV: you're a bot" keeps growing (YT 1,732, TikTok 893).
- Instagram stays near zero (0-12 views) apart from Dec 13 (136), Dec 18 (152) and Ep 1 (52, 5.6 s avg): looks like a reach problem on the account, not the content.
- Dec 20 has two YouTube posts (134 and 0 views); keep an eye out for duplicates after a failed upload.
- Week of Dec 28: 7 different styles, but keep the recurring characters (Max, Pip, Raidlord, Nova) and longer 16-19 s stories, since they held watch time.

**2026-12-20 (Dec 12-19, first short batch):**
- Best ever: Dec 18 "POV: you're a bot" (character/POV skit): YouTube 1,112, TikTok 884, Instagram 152, best watch time (4.1-4.8 s). Dec 17 welcome cards: TikTok 728.
- TikTok is now steady at 250-880 per video. Short format alone did not fix watch time (still 1.5-4 s); characters and a POV did.
- Dec 19 YouTube post failed: "The daily posting limit for this channel has been reached". Watch for it; YouTube may limit uploads on unverified channels.
- Owner asked for story-driven videos: week of Dec 21 is "Max's Server" season 1 (7 episodes, 15-20 s, recurring characters, cliffhangers). Kit: studio/story.js. Compare next Sunday.
- Narrator: use am_michael (American). The owner said the British voice mispronounced words: tts.py now matches the accent rules to the voice, but write numbers and times as words ("three in the morning", not "3 AM"), and spell acronyms with dots ("F.A.Q.").

**2026-12-12 (Dec 6-11):**
- TikTok picked up from Dec 8: 118-224 views per video (Dec 6-7 now show a few views, not 0). YouTube: Dec 6 still best (1,267), the rest 23-148. Instagram: 4-30.
- Average watch time is still 1.5-3 s everywhere: the first second is still the problem. Week of Dec 14 is the first batch in the short format (10 s, hook at frame 0, 1.5 s end card), so compare against it next Sunday.

**Standing rules (from 2026-12-09):**
  1. **Hook in the first second, on screen at frame 0.** Start mid-action on the problem (the messy server, the raid already happening), with a big 3-7 word line. No empty background, nothing that pops in after 0.5 s.
  2. **Shorter: 8-12 s.** End card max 1.5 s (now 2-3 s, about 15 % of each video). The CTA can sit in the caption.
  3. **Before/after and "my server was a mess" problems first;** feature explainers second.
  4. A loop helps: make the last frame lead back into the first.

## Buffer (organization "My organization", id 6b14d886f4c7640bdccb5a2d)
| Platform | channelId | metadata |
|---|---|---|
| YouTube (Plair) | 6b14d93f5ead0a865d2bcff8 | `youtube: {type: "short", title: "<title> #shorts", categoryId: "28", madeForKids: false, privacy: "public", isAiGenerated: true}` |
| TikTok (plairbot) | 6b14d9565ead0a865d2bd08e | `tiktok: {isAiGenerated: true}` |
| Instagram (plaircontact, business) | 6b14db685ead0a865d2bdd9b | `instagram: {type: "reel", shouldShareToFeed: true, isAiGenerated: true}` |

`schedulingType: "automatic"`. Attach the video as `assets: [{video: {url: <raw link>}}]` (a link pinned to the commit, e.g. `.../plair-media/<commit>/videos/<file>.mp4`). Buffer's newer `upload_asset` step currently fails ("connector requires additional permissions"); the url form still works. Video asset URL: `https://raw.githubusercontent.com/PlairDiscordbot/plair-media/main/videos/<file>.mp4`.
Free plan: max 10 queued posts per channel (a week of 7 fits).

Links: website https://plair.dev · Discord support server https://discord.gg/plair (the old discord.gg/JRB9eXanD7 link is retired).

Captions: hook line + one-line payoff + "Free at plair.dev" (Instagram: "plair.dev (link in bio)") + 4-5 hashtags
(#discord #discordserver #discordbot + topic tags like #gaming #discordtips #discordmod). YouTube title under 70 chars, ends with #shorts.

## Owner's preferences (important)
- **No music.** Sound effects (`sfx.py`) on every action: pops, whooshes, key clicks, thuds, low chimes.
- **No high-pitched sounds.** Keep sfx.py as is (low dings, soft wooden ticks, low-pass at 4.5 kHz). Don't add bright/beepy sounds.
- **Pip has no voice.** Pip only "talks" in text: speech bubbles, signs, chat messages. Never give Pip a spoken voice.
- **Show the dashboard, not commands** (owner said so on 2026-12-07). From the week of 2026-12-14 on, videos show features being set up in the Plair dashboard (plair.dev/dashboard: browser-style window, sidebar with feature pages, toggles, dropdowns, Save button, emoji picker on text fields), not typed slash commands like `/setup` or `/giveaway`. The site itself says "Set up in the dashboard, no commands needed." Members' own commands inside Discord (e.g. /rank) may still appear briefly, but the setup action is always a dashboard click. Keep dashboard mockups generic and plausible; don't invent features that aren't in the list below.
- Posting time 18:00 Oslo. Weekly batch of 7 ready by 11:00 on Sunday; a "video is live" update each day after 18:00.

## Creative freedom (owner said so on 2026-12-06)
The owner wants us to experiment to get engagement. Allowed and encouraged:
- **Own styles**: try new formats, layouts, pacing, skits, memes, POV jokes, quizzes ("guess the setup"), countdowns. Don't make every video look like the first one.
- **AI voices** (`tts.py`, Kokoro, runs locally): narrator voices only: am_puck / af_heart / am_michael / af_bella (a narrator, never Pip).
  Mix it up: some days voice, some days text-only. Always also show the words on screen (most people watch muted).
  Mix voice with sfx: `ffmpeg -i fx.wav -i voice.wav -filter_complex "[1]adelay=1200|1200[v];[0][v]amix=inputs=2:normalize=0" out.wav`
  (voice at full level, sfx under it). The posts already set isAiGenerated: true.
- **Pip instead of the logo at special moments**: e.g. the P in the logo pops and turns into Pip, Pip peeks out from behind the logo on the end card,
  Pip takes over the corner logo when something big happens, Pip reacts to the viewer ("comment your server name"). 
- **Seasonal/special times**: December = Christmas (Pip with a Santa hat, snow), New Year countdown, Halloween, Plair updates/version releases.
- **Engagement hooks**: ask a question in the caption or on screen ("Which template would you pick?"), "part 2?" endings, "comment X" prompts.
Rules that stay: only show real Plair features, no real people/brands/characters, no copyrighted music, keep it friendly. Note in LOG.md what style was tried.

## Making a video
Tools: `render.py` (Playwright + Chrome → mp4, 1080x1920, 30 fps), `lib.js` (helpers, Pip, logo, end card), `extra.js` (chat messages, speech bubbles, captions, snow, Santa hat), `base.css` (brand look), `sfx.py`.
Setup in a fresh session: `apt-get install -y fonts-noto-color-emoji` (emoji), Playwright + /usr/bin/google-chrome, numpy, scipy, ffmpeg; for voices `pip install --break-system-packages kokoro-onnx soundfile` (tts.py downloads the model from GitHub).

1. Copy the newest page in `studio/videos/` as a starting point. A page defines `window.seek(t)` that draws the frame at time t.
2. Check stills first: `python render.py videos/X.html /tmp/x.mp4 1 0 1.5 5 9 12 15` → `stills/` (the first number is a dummy length; the still times follow it).
3. Render: `python render.py videos/X.html X_video.mp4 <seconds>` (15-20 s).
4. Sound: `python sfx.py X.wav <seconds> pop@0.0:5 swoosh@0.15 key@3.8 ... sparkle@13.35` — one cue per thing that moves.
   Cues: whoosh, swoosh, pop:n (n = pitch step 0-7), key, enter, tick, thud, ding, chime:n, boing, glitch, riser:len, sparkle.
5. Mux: `ffmpeg -i X_video.mp4 -i X.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 160k -shortest out.mp4`.
6. Save the sfx cue list in `studio/videos/<same name>.sfx.txt`.

Style: dark navy + dotted grid, Inter font, cyan→indigo→violet gradient text (`.grad`), teal pills, Plair logo top left,
dashboard mockups for setup actions (see Owner's preferences), Pip the mascot (`makePip`, moods: hi, idle, think, yay, oops, sleep, point, lost). Big hook text in the first second.
Keep important things out of the bottom 300 px (app buttons cover it). Always end with the shared end card (`END_HTML` + `endCard`).

## What Plair does (only show real features)
- `/setup` one-click server setup: templates gaming, streamer, community, study. Roles, channels, permissions, rules channel. Own fonts, separators, emojis. Backup before every change. Never deletes anything.
- Tickets with a panel, FAQ smart answers, ticket ratings.
- Automod: scam links, invite ads, spam (deletes the whole spam burst). Warnings, timeouts, bans with case numbers, automatic punishments.
- Verification (button or captcha) and anti-raid: locks the server and removes raid accounts. Anti-nuke counts mass bans/kicks and undoes them.
- Levels & XP with role rewards, /rank, /leaderboard.
- Voice rooms: join one channel, get your own room, deleted when empty.
- Community: announcements (scheduled/repeating), giveaways, suggestions with voting, self-roles/reaction roles, welcome messages, member count channel, lockdown.
- Stream alerts for Twitch/YouTube (Premium). AI answers in tickets (Premium/Pro).
- Backups (restore channels and roles in one click), logs, insights. Dashboard at plair.dev with an emoji picker on every text field.
- 9 languages. Free plan covers setup, safety and community.

## Dashboard reference (checked on the real plair.dev/dashboard, 2026-12-07, v2.2.0)

Use this for every dashboard mockup. Mockups use made-up server, channel and member names; never copy real ones.

### Look and colours
- Dark navy page with two soft glows: a sky-blue glow top left and a violet glow top right. Font: system sans (Segoe UI / Inter look). Emoji are used as icons everywhere.
- CSS colours: background `#0f172a` (also `#111c33`), cards `#15213b` → `#111c33` (top-to-bottom gradient), raised card `#1b2a48`, text `#e2e8f0`, muted text `#94a3b8`, faint `#8c9bb1`, lines `rgba(148,163,184,.14)`.
- Accents: indigo `#6366f1`, sky `#38bdf8`, violet `#8b5cf6`. Brand gradient `linear-gradient(135deg,#38bdf8 0%,#6366f1 55%,#8b5cf6 100%)`. Good `#34d399` (green), warn `#fbbf24`, bad `#f87171`.
- Cards: 18px corners, 1px faint border. Inputs and dropdowns: background `#0f172a`, 1px sky border `rgba(56,189,248,.28)`, 10px corners, grey placeholder ("e.g. Discord Nitro (1 month)").
- Main buttons (Start giveaway, Build server, Save settings): pill shape (fully round), brand gradient, white bold text. Small secondary buttons ("Open", "1h", "6h", "1 day"): dark pill with faint border.
- Toggles: small round switch, grey when off. Green check circles mark finished steps.
- Pip (blue round mascot with an antenna) peeks over the top-right edge of the first card on every page.

### Layout
- **Top bar:** Plair "P" logo + "Plair" + version pill "v2.2.0" on the left; language picker (flag + "English"), user avatar + name, and a "Log out" pill on the right.
- **Server header:** "← All servers" link, then the server icon (rounded square) + big bold server name + "8 members" in grey under it.
- **Left sidebar** (a card): group headers in small coloured CAPS with an emoji and a ▾ arrow; items below in normal text. The active item has a lighter background and an indigo bar on its left. A small dot on the right of items shows status: green = on, grey = off.
- **Main area** to the right of the sidebar: a page title bar card (emoji + title, e.g. "🎉 New giveaway"), then stacked setting cards. Many pages have a **"Preview in Discord"** panel on the right that shows the real embed/message as it will look in Discord and updates live.

### Sidebar (exact names, top to bottom)
- 🚀 START: Getting started · 10/11, Insights
- 💎 PLAIR PREMIUM: Plans & billing, Plair's look 💎
- 🧱 SERVER CREATION: Build from template, Clean up
- 🎫 TICKETS: Setup, Panel, FAQ, History
- 📣 ANNOUNCEMENTS: New announcement, Scheduled & posted
- 🎉 GIVEAWAYS: All giveaways, New giveaway
- 👥 MEMBERS: Verification, Welcome & auto-roles, Self-roles, Applications, Invite tracking, Temp roles, Modmail
- 💬 COMMUNITY: Levels & XP, Voice rooms, Suggestions, Auto-responders, Starboard, Sticky messages, Polls, Member count, Stream alerts 💎
- 🛡️ SECURITY: Automod, Mod cases, Protection & Logs, Anti-raid (joins), Mod logs, Backups

### Pages
- **Getting started:** "🆕 What's new in v2.2.0" card (3 lines, each with an "Open" pill, ✕ to close). Progress ring "10/11" + "✨ The basics are done". Checklist cards: "🛡️ Keep your server safe" (Give Plair its permissions, Build your server, Pick a log channel, Turn on automod, Set up verification, Anti-raid on joins, Make a backup) and "✨ Make it nicer" (Post a ticket panel, Add FAQ answers, Welcome new members, Post a self-role panel → "Set up →"). Done steps have a green check and crossed-out title.
- **Insights:** range pills 7 days / 30 days / 90 days 💎. Stat tiles: 👥 Members, 💬 Messages, 🙋 Active members, 📥 Joins / 📤 Leaves, 🛡️ Mod actions. Charts: Messages per day, Joins and leaves, Busiest hours, Mod actions per day, 🎫 Tickets.
- **Build from template:** "1. Pick a template" cards: Gaming community, Streamer community, General community, Study group, ✨ Describe your server (💎 Premium). "2. Pick a style" grid with a mini channel preview each: Classic, Modern (`📜・rules`), Pipes (`📜┃rules`), Aesthetic, Bold, Tree (`├📜・rules`), Brackets (`「📜」rules`), Gamer, Dark, Minimal. "3. Write your rules": rule list with suggestion chips (🤝 The basics, 💬 Chat, 🛡️ Safety & privacy, 🔊 Voice, 🎮 Gaming …) and "+" rows, "Recommended set", "Clear all". Toggle "🎨 Restyle my existing channels too" (shows "29 NAMES CHANGE" with old → new names). Right side: "Preview in Discord" channel list with collapsible categories (📌 INFO, 💬 COMMUNITY, 🎮 VOICE, 🎫 SUPPORT, 🛡️ STAFF 🔒) and "ROLES · 3: Admin, Moderator, Member". Footer line "5 categories · 15 channels · 3 roles. Nothing is deleted; things that already exist are skipped." Button: **Build server**.
- **Tickets → Setup** ("⚙️ Ticket setup", "0 open tickets", **Save changes**): ⚙️ Ticket settings (Tickets on, Staff role, Ticket category "Automatic: Plair creates 🎫 Tickets", Open tickets per person, Answer automatically from the FAQ, match: Relaxed / Normal (recommended) / Strict), 👋 First message in a ticket, 🤖 AI answers (Premium; tone Friendly / Professional / Short and to the point), ⭐ After closing (Ask for a rating, Also ask for a comment, Send them the conversation, Post transcripts in).
- **Tickets → Panel** ("📌 Ticket panel"): 📌 Panel message (Post the panel in, Title, Text, Reply-time line, Small text at the bottom, Show "How it works", "💡 Common questions" button), 📂 Topics (each: emoji + name + ↑ ↓ ×, Staff for this topic, Ticket channel name; "+ Add topic"). Preview: embed "🎫 Need help? We've got you." with a topic menu.
- **Giveaways → All giveaways:** "🎉 Giveaways · 0 running", button "+ New giveaway", empty text "No giveaways yet. Create your first one, and give your boosters or VIPs extra entries."
- **Giveaways → New giveaway:** cards 🎁 Prize (Prize, Description, Post in, Number of winners, Ping when it starts), ⏱️ Timing (Ends at date field + pills 1h / 6h / 1 day / 3 days / 1 week, toggle "Schedule the start for later"), 📋 Requirements (Members need any/all of these roles, Blocked roles, Min. account age (days), Min. days in server, Min. level, Min. invites), ✨ Bonus entries ("+ Add bonus role", "×3 means three tickets in the hat"). Button **Start giveaway**. Preview: "Plair Giveaways" embed, "🎉 Your prize", Ends / Winners / Entries / Hosted by, small "EVENTS · Giveaway" banner, footer "Plair Giveaways · Click 🎉 to enter", indigo button "🎉 Enter (0)".
- **Verification:** status card "✅ Verification is on" with "Re-post panel" and "Turn off". 🧩 How members verify: two choice cards "👆 One click" and "🔐 Image captcha". 🔑 Access (Verify channel, Roles to give after verifying, Channels new members can still read). 🛡️ Extra safety (Minimum account age (days), Kick members who haven't verified after, Log every verification). **Save settings**. Preview embed "Plair Verification · Welcome to <server>" with green "✅ Verify" button.
- **Welcome & auto-roles:** 👋 Welcome message (Send a welcome message, Channel, Title, Message, insert chips `{user} {username} {server} {count} {inviter} {invites}`, Ping the member, Plair banner, Their avatar), 🖼️ Welcome image (designs: Plair, Ocean, Sunset, Forest, Candy, Midnight), 🎭 Auto-roles (Give these roles to new members, …to new bots, Wait until they verify), ✉️ Private message (Also send a DM), 🚪 Goodbye message.
- **Levels & XP** ("⭐ Levels", toggle "Levels on"): XP per message (range), XP at most once every (15 seconds … 5 minutes), "How fast people level up" table (Level 1 = 100 XP ≈ 5 messages … Level 50), 🎉 Level-up message (In the channel where they chatted / In a channel I pick / In a DM / Don't announce it), 🏅 Level roles ("+ Add a level role"), 🚀 XP boosts 💎, 🖼️ Rank card (designs Plair, Ocean, Sunset, Forest, Candy, Midnight), 🏆 Leaderboard, 🙈 No XP in.
- **Voice rooms** ("🔊 Voice rooms", toggle "Voice rooms on"): Join this channel to make a room + "➕ Create it for me", Put the rooms in, Room name (`{user}`), Max people per room. 👀 Preview: category "╭─ 🔊 VOICE ROOMS" with "➕・Create a room" and "<name>'s room". 🎛️ Room controls list (👥 Size free; 💎 Pro: ✏️ Rename, 🔒 Lock / 🙈 hide, ✅ Let someone in, 👢 Kick, 👑 Give the room away, 🙋 Claim). 🎧 Rooms right now.
- **Automod** ("🛡️ Automod", toggles "Automod on", "Tell people why"): Quick start cards 🌿 Relaxed / ⭐ Recommended / 🔒 Strict, 🙈 Never check (roles, channels), 📏 Rules list, each with an action dropdown (Delete message / Delete + warning / Delete + timeout / Delete + kick): 🎣 Scam links, ✉️ Invite links, 💨 Spam ("messages in seconds"), 📢 Mass pings, 🔁 Repeated messages, 🚫 Blocked words, 🔗 All other links, 🔠 CAPS. **Save settings**.
- **Anti-raid (joins):** live card "🛡️ Watching joins · A raid is 10 joins within 15 seconds" with lockdown pills 10 min / 30 min / 1 hour / 3 hours and "Start lockdown". 📈 Raid detection (Protection on; Joins + Within (seconds); presets Small server / Medium / Big server), 🚨 During a raid (Kick them / Time them out / Only alert; Lockdown lasts (minutes); ping role), 🆕 New-account filter, 📜 Join raids history.

## Concept ideas (rotate formats)
before/after server · raid stopped live · "POV: you're a mod at 3am" · ticket answered by itself · levels/XP role-up · voice room appears and vanishes ·
"3 bots you can replace with one" · Pip skit (Pip sleeps, raid hits, Pip wakes up) · tip of the day (e.g. hide staff channels) ·
backup saves the day · scam link deleted · giveaway in 10 seconds · update/changelog spotlight · "rate my server setup" · templates compared.
