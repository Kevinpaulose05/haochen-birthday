# 🐒 Haochen's Birthday Site

An interactive puzzle-journey birthday website. Everything lives in `site/`
(the original photos in `Haochen/` are untouched; web-sized copies are in `site/assets/`).

## Run it

```bash
node serve.js
```

Then open http://localhost:8123

(Any static server pointed at `site/` works too.)

## The journey

1. **"Happy Birthday, Sheryl"** — government-name joke, struck through
2. **刘昊晨** — her real name in Mandarin + three baby photos from China
3. **Gate puzzle** — "what is our favorite thing to do every morning?" → *monkey backpack*
4. **How it started** — first-met memories
5. **The biriyani moment** — when Kevin fell in love + the Kerala banana-leaf photo
6. **The montage** — adventures photo wall
7. **The Restoration Room** — tile-swap puzzle: restore 4 scrambled masterpieces
8. **The artist** — phoenix plate, clay figurines, her cooking, subtle IMDb credit link
9. **The gem** — tap-through: capable / badass / confident / quick-witted / well-spoken / stylish / dripped out / kind
10. **The promotion** — her new business card (Registered Investment Advisor), recreated in HTML
11. **The Potato Fishing Derby** — tap-to-cast pond game; catch 5 potatoes
12. **Parents** — the thank-you for being there through everything
13. **Valentine & co.** — Valentine, Doobie, Abby, Cali, DeeDee
14. **Poker night** — one full hand of Texas hold'em vs Kevin and Valentine (blinds, flop, turn, river), replayable
15. **Two worlds collide** — her mom, Esther & Vincent, his parents
16. **Finale** — crack the two boiled eggs → 生日快乐 + confetti + portfolio link

Both games show a small "skip" link after 5 seconds, in case she'd rather
move on than finish them.

## ✏️ One thing to verify before showing her

1. **Her name characters** — `site/index.html` uses **刘昊晨**.
   Verify these are her actual characters (Haochen has several possible spellings,
   e.g. 浩辰 / 昊晨 / 浩晨) and correct if needed — also update the seal character
   (`<span class="seal">晨</span>`) and the finale if you change it.

Copy lives in `site/index.html`; photo captions are inline there and in the
`GEMS` list in `site/app.js` — tweak any line to make it more *you two*.
