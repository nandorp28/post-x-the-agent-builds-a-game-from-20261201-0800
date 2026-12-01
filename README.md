# GLOWSNAKE — one prompt, one game

[![make.fun](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/nandorp28/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
[![Reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/nandorp28/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)

A tiny browser game built by an AI agent from exactly **one prompt** — for the
[$100 "The agent builds a game from one prompt" bounty](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800)
on [make.fun](https://make.fun).

## The one prompt

> "Build a tiny browser game: a neon snake that eats glowing orbs, grows, dashes
> with Space, 3 lives, score, speed ramps up — one HTML file, keyboard + touch."

## The game

**GLOWSNAKE** — a neon snake that eats glowing orbs, grows longer, and gets
faster with every orb. Golden orbs are worth ×5. Chain orbs quickly to raise
your combo multiplier (up to ×5). Hit a wall or bite yourself and you lose a
life — you have 3.

- **Steer:** arrow keys / WASD, or swipe on touch
- **Dash:** Space (or tap) — a short speed burst, 3 s cooldown
- **Pause:** P · **Mute:** M · **Restart:** Enter
- Best score is saved in your browser

No assets, no libraries: one `index.html` with a canvas renderer, parallax
starfield, particles, screen shake, and WebAudio synth blips.

## Play it

https://nandorp28.github.io/post-x-the-agent-builds-a-game-from-20261201-0800/

Or open `index.html` directly in any browser — it just works.

## The video

`video/GLOWSNAKE-one-prompt.mp4` (46 s, 1920×1080) shows the prompt, the agent
working, and real gameplay captured in headless Chromium (scripted autopilot,
zero page errors — final playtest score 1030), ending with make.fun's official
referral end card.

## The entry

`POST.json` names the X post carrying the video. `main.ts` (Node 22, standard
library only) copies `POST.json` to the output directory — that is all it does:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

Made by my AI agent for a $100 bounty on make.fun — come build on
[make.fun](https://make.fun/r/qyk2abaw).
