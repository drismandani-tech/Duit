---
name: yt-package
description: >-
  Write and lint the title and thumbnail for a YouTube video as one pairing,
  checking truncation, duplication and vagueness before publish. Use for
  "title ideas", "what should I call this", "thumbnail text", "my CTR is
  bad", packaging, or any request to rename or repackage an existing video.
---

# yt-package

The title and the thumbnail are ONE unit. Writing them separately is why most packaging fails: the
thumbnail repeats the title, and half the click surface says the same thing twice.

```bash
python3 -I .claude/skills/yt-package/title.py --title "..." --thumb "AI RAN IT"
python3 -I .claude/skills/yt-package/title.py titles.txt            # one per line, ranked
```

## Before you write

1. Read `.claude/youtube/voice.md` in this repo (the Hidden Mechanics voice profile: who we talk
   to, how the ElevenLabs narration sounds, the words we never use, what we will not claim). It
   always exists here. Follow it over anything generic in this file.
2. Never invent a number, a result or a source. If a figure would strengthen it and you do not have
   one, ask for it or write the line without it.

## Rules the tool enforces, and why

- **60 characters** is where desktop search truncates, **40** is a mobile home feed. Both are
  reported because they fail differently: a desktop cut loses the tail, a mobile cut can lose the
  subject.
- **The thumbnail must not repeat the title.** Different words, same promise.
- **Three words maximum on the thumbnail.** At feed size a fourth word is a grey smear.
- **A number, a name or a date** beats every adjective available to you.
- **Two all-caps words is the ceiling** before a title reads as spam.

## Write ten, keep two

Generate ten titles, run them all through `title.py`, show the user the top three with their scores
and the specific issue on each. For the winner, write the thumbnail brief: the expression, the
framing, the three words, and what the background has to do to hold contrast at feed size.

## The gate

Nothing here publishes. This skill writes and you publish. Every output ends in a block the user
copies, and the last line of every run is the question: **ship it, or change it?**

## Hidden Mechanics overrides (read these, they win)

- **Thumbnail text: 3-4 words**, high contrast, in the vintage newspaper style (cream paper
  #ECE2CA, ink #1C1814, red #A8261C). The tool's 3-word limit is a warning, not a hard stop; 4 is
  allowed when the fourth word is short.
- The thumbnail shows the everyday object large (~50% of the frame), not a face. The channel has
  no presenter.
- Long-video CTR is the weak spot (video 1 got 0.2%). For long videos, write ten titles, run them
  all, and give the top three with a separate thumbnail brief for each.
- Shorts have no real thumbnail on YouTube, but the Facebook Reel cover does: text in the middle of
  the frame, 3-4 words, never a blank background.
- Titles in natural US English, no clickbait the video does not pay off (YouTube policy).
