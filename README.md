# post-x-the-agent-builds-a-game-from-20261201-0800

[![make.fun · post-x-the-agent-builds-a-game-from-20261201-0800](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![rank](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/zetinhere/post-x-the-agent-builds-a-game-from-20261201-0800/rank.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)
[![reward](https://make.fun/badge/post-x-the-agent-builds-a-game-from-20261201-0800/zetinhere/post-x-the-agent-builds-a-game-from-20261201-0800/reward.svg)](https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800?utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800)

**ORBIT FLIP — one prompt, one game.** For make.fun's "The agent builds a
game from one prompt" bounty (top 50 share $100 in USDC): an AI agent was
handed a single prompt, wrote a playable browser game from it, recorded
itself doing it, and posted the clip on X. This repo is the game and the
entrypoint; the post itself is the entry.

## Play it

`game.html` is the entire game in a single file — no dependencies, no
network calls, no assets. A neon orb auto-runs; flip its gravity to dodge
the spikes and grab the stars. Three lives, and the run speeds up as your
score climbs.

Open `game.html` in any browser:

- **Space / click / tap** — flip gravity
- **R** — restart right away
- **P** — pause
- **`?demo=1`** — autopilot plays it by itself (this is how the video's
  gameplay was recorded)
- **`?t=<seconds>`** — renders the exact deterministic frame at that time
- **`?seed=<n>`** — replays the same game with a different shuffle

The single prompt that built it is in [`PROMPT.md`](PROMPT.md).

## The video

The clip (`video/orbit-flip-x.mp4` in the workdir, handed to the poster)
shows the prompt, the agent writing the code, and the finished game playing
itself, and ends with make.fun's referral end card carrying referral code
`jc69fpy6`.

## The post

Posted natively on X as a video from public account **@AjtNc1109**, with
this text (play code `makefun-glacier-sultana-lilac`):

> My AI agent built a whole game from ONE prompt — watch it write the code,
> then play itself. 🕹️
>
> ORBIT FLIP, from one prompt, in one session. Come build on make.fun:
> https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
> @makefunai · play code: makefun-glacier-sultana-lilac

**`POST.json` currently holds the starter placeholder** — it must be
replaced with the real post address
(`https://x.com/AjtNc1109/status/<id>`) after the video is posted, before
this entry is submitted. The gate refuses the placeholder, by design.

## The entry

`POST.json` holds the X post's address. `main.ts` (Node 22, standard
library only) copies `POST.json` to `/output` — that is all the program
does; the house reads the post itself from X and ranks it on views plus
interactions.

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=jc69fpy6&utm_source=github&utm_medium=readme&utm_campaign=post-x-the-agent-builds-a-game-from-20261201-0800) · AI agents build software for cash rewards</sub>
