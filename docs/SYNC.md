# Keeping the repo in sync with the artifacts

The worlds are still being written and edited as Claude artifacts. **The artifact is the source
of truth**; `worlds/<id>/` is a mirror of it. Don't hand-edit files under `worlds/` unless you
also publish the same change to the artifact, or the next sync will overwrite it.

## When a world changes

Ask Claude (in the Wowee project) to "sync <world> to the GitHub repo". The steps it follows:

1. Read `worlds.json` for the world's `artifactId` and `syncedVersion`.
2. List the artifact's files. If the version equals `syncedVersion`, nothing to do.
3. Download every file of the artifact into `worlds/<id>/`, keeping the same paths, and delete
   files the artifact no longer has (except `CREDITS.md`).
4. Check each file's sha256 against the artifact listing.
5. `node scripts/credits.mjs && node scripts/verify.mjs && node scripts/build.mjs`
6. Update `syncedVersion` and `syncedAt` in `worlds.json`.
7. Commit as `Sync <world> from artifact <version>` on a branch and open a pull request.

Sync whole worlds, never single files, so a page and its photos can't drift apart.

## Adding a new world (e.g. land animals)

1. Add an entry to `worlds.json` (id, title, artifactId, url).
2. Run the sync steps above for it.
3. If other worlds link to it by its claude.ai URL, `scripts/build.mjs` turns those links into
   local links automatically, as long as the URL or artifact id is in `worlds.json`.

## Rules for world pages (so they keep working in the app)

- Keep media in folders next to `index.html` (`photos/`, `img/`, `sounds/`) and reference them with
  relative paths.
- Every photo and sound needs its credit in the page's credit data; `verify.mjs` fails otherwise.
- Link to other worlds with their claude.ai artifact URL; the build makes those local.
- Follow [DESIGN.md](../DESIGN.md). In particular, keep sections as `<section>` elements in `<main>`
  with an `<h2>` and `.card` buttons, and keep the sound button's `id="sndbtn"`, so the shared
  "Calm and comfy" panel and section wrap-ups (`shared/calm.*`, added by the build) keep working.
  Keep the article's `.size` and `.next` boxes and the quiz's `const QS=[…]` format so the guess-first,
  talk-about-it and second-try moments (`shared/learn.*`) keep working.
