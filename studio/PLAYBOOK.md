# Plair daily video playbook

Every day one short vertical video about Plair goes to YouTube Shorts, TikTok and Instagram Reels through Buffer.
The owner approves each video before it is scheduled. Nothing is posted without an explicit "yes" from the owner in chat.

## Weekly flow (every Sunday, done by 11:00 Oslo)
One video per day, Monday to Sunday, posted at 18:00 Oslo. All 7 are made in one batch on Sunday morning.
1. Make 7 videos for the coming Monday-Sunday (see "Making a video"). Each a different concept/style, none already in `LOG.md`. Skip any date that already has a row in LOG.md.
2. Push each mp4 as `videos/YYYY-MM-DD-<slug>.mp4` (date = the day it will post) and its page as `studio/videos/YYYY-MM-DD-<slug>.html`.
3. Send all 7 to the owner (SendUserFile) with a numbered list: day, concept, caption, YouTube title. Push notification: "This week's 7 videos are ready". Ask the owner to go through them and say yes / what to change per video.
4. Schedule only the videos the owner approves: 3 Buffer posts each, `mode: customScheduled`, `dueAt: <its day>T18:00:00+01:00` (+02:00 in summer time; check get_account currentTime).
   Change requests: change, re-push, re-send that video, ask again. Unapproved videos are not posted.
5. Add a row per video to `LOG.md` (date, slug, concept, style, status).

A separate daily task at about 18:12 checks Buffer and tells the owner when that day's video went live (or failed).

## Buffer (organization "My organization", id 6b14d886f4c7640bdccb5a2d)
| Platform | channelId | metadata |
|---|---|---|
| YouTube (Plair) | 6b14d93f5ead0a865d2bcff8 | `youtube: {type: "short", title: "<title> #shorts", categoryId: "28", madeForKids: false, privacy: "public", isAiGenerated: true}` |
| TikTok (plairbot) | 6b14d9565ead0a865d2bd08e | `tiktok: {isAiGenerated: true}` |
| Instagram (plaircontact, business) | 6b14db685ead0a865d2bdd9b | `instagram: {type: "reel", shouldShareToFeed: true, isAiGenerated: true}` |

`schedulingType: "automatic"`. Video asset URL: `https://raw.githubusercontent.com/PlairDiscordbot/plair-media/main/videos/<file>.mp4`.
Free plan: max 10 queued posts per channel (a week of 7 fits).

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
2. Check stills first: `python render.py videos/X.html /tmp/x.mp4 0 1.5 5 9 12 15` → `stills/` (look at them).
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

## Concept ideas (rotate formats)
before/after server · raid stopped live · "POV: you're a mod at 3am" · ticket answered by itself · levels/XP role-up · voice room appears and vanishes ·
"3 bots you can replace with one" · Pip skit (Pip sleeps, raid hits, Pip wakes up) · tip of the day (e.g. hide staff channels) ·
backup saves the day · scam link deleted · giveaway in 10 seconds · update/changelog spotlight · "rate my server setup" · templates compared.
