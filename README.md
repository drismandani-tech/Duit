# Duit

Short fact videos about money, science and tech, made with [Remotion](https://www.remotion.dev).

## Make a video

1. Open the **Actions** tab on GitHub.
2. Pick **Render video**, press **Run workflow**, type the video ID (e.g. `Penny`), and run it.
3. When it finishes (green check), open the run and download the video under **Artifacts**.

## Structure

- `src/videos/<name>/` - one folder per video, each with its own scenes and timing
- `src/components/` - shared building blocks (coin, background, text animation)
- `public/` - voiceover and sound files
