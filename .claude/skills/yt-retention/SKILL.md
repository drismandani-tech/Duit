---
name: yt-retention
description: >-
  Read a YouTube Studio audience-retention export and find where viewers
  actually leave, then say what to change. Use for "why do people stop
  watching", "my retention is bad", a pasted retention chart or CSV, or "fix
  my pacing".
---

# yt-retention

The retention graph is the only honest feedback YouTube gives you. Almost nobody exports it.

```bash
python3 -I .claude/skills/yt-retention/retention.py retention.csv --duration 600
python3 -I .claude/skills/yt-retention/retention.py retention.csv --transcript transcript.srt
```

Getting the file: Studio -> a video -> Analytics -> Engagement -> the audience-retention chart ->
the download icon -> "Audience retention".

## Three different problems

- **HOOK LEAK** - what is lost in the first 30 seconds. Under 25% is healthy. This is always the
  first thing to fix and it is always the first fifteen seconds of script, never the edit.
- **CLIFFS** - single steep drops. A cliff is a moment: a topic change with no signposting, a
  sponsor read, a long setup. With `--transcript` the tool prints what was being said there, which
  is what makes the report actionable instead of interesting.
- **SLIDE** - the steady bleed across the middle. A flat slide is pacing. The fix is cutting, not
  rewriting.

## What to hand back

Name the single biggest leak and one change for it. Not a list of five. Then, only if asked, the
rest. And if the hook leak is healthy and the slide is flat, say the video is fine and the problem
is packaging - send them to `/yt-package`.

## The gate

Nothing here publishes. This skill writes and you publish. Every output ends in a block the user
copies, and the last line of every run is the question: **ship it, or change it?**

## Hidden Mechanics overrides (read these, they win)

- **Deri works from a phone and tablet.** The YouTube Studio app has no export button. If Deri sends
  screenshots of the retention chart instead of a CSV, read the curve off the image (percent at
  seconds 0, 3, 5, 8, 10, 15, 20 and the end), write those points to a two-column CSV
  (`seconds,percent`) and run the tool with `--duration`. Say the points are read by eye.
  A CSV can also come from studio.youtube.com opened in "desktop site" mode in the phone browser.
- **Shorts break the HOOK LEAK number.** The tool calls the first 30 seconds "the opening", which is
  the whole of a 26-second Short, and looped Shorts start above 100% because of rewatches. For
  Shorts ignore HOOK LEAK and report instead: the percent at second 3 and second 8, the biggest
  CLIFF, and the percent at the end. Pair it with the "stayed to watch vs swiped" figure from
  Studio, which is the real hook number for Shorts.
- Pass the narration script with `--transcript` when there is one (`*-narasi.txt` has no
  timestamps; build a rough .srt from the scene timings in the Remotion composition).
- **Weekly rule:** collect data for every video of the week first and analyse them together at the
  end of the week. Do not suggest re-editing a single video mid-week.
- Explain the result to Deri in simple Indonesian.
