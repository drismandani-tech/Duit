---
name: yt-script
description: >-
  Write a YouTube video script from a raw idea - hook options off 21
  formulas, scored, then the full spoken script with the retention beats
  marked. Use whenever the user wants a video script, a hook, an opening
  line, "what should I say", "write my next video", or is about to record
  and does not have the first fifteen seconds yet.
---

# yt-script

One idea into a script somebody finishes.

Two tools live in this folder and both actually run. Use them. Do not eyeball the hook.

```bash
python3 -I .claude/skills/yt-script/hookscore.py hooks.txt              # rank your hook options
python3 -I .claude/skills/yt-script/hookscore.py --hook "one line"      # score a single one
```

## Before you write

1. Read `.claude/youtube/voice.md` in this repo (the Hidden Mechanics voice profile: who we talk
   to, how the ElevenLabs narration sounds, the words we never use, what we will not claim). It
   always exists here. Follow it over anything generic in this file.
2. Never invent a number, a result or a source. If a figure would strengthen it and you do not have
   one, ask for it or write the line without it.

## The shape

**The first 15 seconds is the whole job.** It does three things or the video leaks: confirm the
click the title promised, open a question the viewer cannot close, and prove the payoff exists.

1. **Hook.** Write FIVE against [the 21 formulas](hooks.json), run them through `hookscore.py`,
   keep the top two, and show the user both with their scores. Never hand over one hook.
2. **The turn** (0:15-0:45). Say what the video is going to do, in one sentence, and start doing it.
   No channel intro, no "before we get started", no subscribe pitch. Those are the single most
   common cause of the 0:30 cliff.
3. **The body.** One idea per beat. Mark each beat with what is ON SCREEN, not just what is said -
   a talking head with nothing to look at is a podcast.
4. **The payoff.** Deliver the thing the hook promised, explicitly, and say that you are delivering
   it: "that is the prompt, it is in the description".
5. **The close.** One ask. Not three.

## What to hand back

- the two best hooks with their scored panels
- the script, beat by beat, with `[ON SCREEN: ...]` on every beat
- the runtime estimate at 150 words per minute
- one line naming which formula the winning hook used and why it fits this idea

## The gate

Nothing here publishes. This skill writes and you publish. Every output ends in a block the user
copies, and the last line of every run is the question: **ship it, or change it?**

## Hidden Mechanics overrides (read these, they win)

This channel has no camera, no presenter and no recording session. Every video is a Remotion
composition with ElevenLabs narration, so "take", "on camera" and "talking head" above do not apply.
Read `[ON SCREEN: ...]` as the Remotion scene: the object, the text on screen, the camera move.

- **Shorts (25-28 seconds, looped).** The hook is the first 0-2 seconds: an everyday object on
  screen in frame 1 plus a flat claim about it, in 5-10 spoken words. A second surprise lands at
  seconds 3-5 (new image + big text). The last line runs straight back into the first ("Because...")
  so the loop is seamless.
- **Scoring short hooks.** `hookscore.py` was tuned on 10-15 second hooks, so a 6-word Shorts hook
  loses BREVITY points for being short. Score the first two spoken sentences together (roughly
  seconds 0-5) as one line, and treat the score as a reason to look again, never as a verdict.
  Keep the five candidates you scored in the reply so Deri can compare.
- **Long videos.** The promise of the whole video must be said inside the first 15 seconds, then a
  one-line list of what is coming, then start. No channel intro, no subscribe pitch at the top.
- **Facts.** Every number, date and name needs a source you checked today. List the sources under
  the script. Money topics are facts and history only, never financial advice.
- **Narration format.** Write the script with ElevenLabs v3 audio tags in square brackets
  (`[curious]`, `[playfully]`, `[deadpan]`, `[short pause]`, `[laughs]`), one sentence per line.
- **Runtime.** ElevenLabs reads ~160 words per minute here; a 26-second Short is ~65-75 words.
- The user (Deri) reads Indonesian. Write the script in English, explain choices to Deri in simple
  Indonesian.
