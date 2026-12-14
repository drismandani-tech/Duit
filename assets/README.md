# assets

`manifest.json` lists every stock file a video uses. The files themselves go in `assets/stock/`
(ignored by git) and are downloaded again in the workflow.

One object per file:

```json
{
  "video": "Penny",
  "source": "pixabay | coverr | nasa | wikimedia | internet-archive | openverse | kenney | ...",
  "id": "the ID on the source site",
  "licence": "Pixabay Content License | Coverr License | Public Domain | CC0 | CC-BY 4.0",
  "author": "name (required for CC-BY)",
  "url": "page URL of the item",
  "local": "assets/stock/<file>"
}
```

CC-BY items must also be listed in `CREDITS.md` and in the video description.
