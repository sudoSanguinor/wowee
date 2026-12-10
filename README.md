# Wowee

A kids' explorer encyclopedia. Each "world" is a self-contained web page with its own
photos, sounds and credits:

| World | Folder | Live artifact |
|---|---|---|
| The Ocean Explorer | [`worlds/ocean`](worlds/ocean) | https://claude.ai/artifact/J66eovp39RX42cTEVa8Hny |
| Long Ago (dinosaurs and early life) | [`worlds/long-ago`](worlds/long-ago) | https://claude.ai/artifact/WphsWqP73L7coMDRuKACy6 |
| History | [`worlds/history`](worlds/history) | https://claude.ai/artifact/4gaQKk3ULqrkTvee1z7n4y |
| Space | [`worlds/space`](worlds/space) | https://claude.ai/artifact/Ht2dxdASUxPQ4sNJ8ThLq8 |

Photo and sound credits for each world are in `worlds/<world>/CREDITS.md`, generated from the
credit data inside each page.

## Layout

```
worlds.json          list of worlds, their artifact ids, and the artifact version last synced
worlds/<id>/         byte-for-byte copy of each artifact (index.html + photos/ or img/ + sounds/)
worlds/<id>/CREDITS.md  generated photo/sound credits
scripts/build.mjs    builds www/: copies worlds, makes links between worlds local, adds a home screen
scripts/credits.mjs  regenerates every CREDITS.md
scripts/verify.mjs   checks referenced media exist and every media file is credited
www/                 build output (not committed); this is what the iOS/Android app will load
docs/SYNC.md         how to pull new versions of a world from its artifact
docs/MOBILE.md       plan for wrapping www/ as an iOS and Android app
```

## Try it locally

Needs Node 18 or newer, nothing to install.

```
npm run build        # writes www/
npm run serve        # serves www/ at http://localhost:8080
```
