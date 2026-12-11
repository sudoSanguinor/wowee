# Wowee

A kids' explorer encyclopedia. Each "world" is a self-contained web page with its own
photos, sounds and credits.

**Play it online:** [sudosanguinor.github.io/wowee](https://sudosanguinor.github.io/wowee/)

Each world started as a Claude artifact, and `worlds/` keeps exact copies of them. The build turns the
artifact links between worlds into local links, so the website, the download and the app never send kids to claude.ai.
The artifact ids live in `worlds.json` (see [docs/SYNC.md](docs/SYNC.md)).

| World | Folder | Play it |
|---|---|---|
| The Ocean Explorer | [`worlds/ocean`](worlds/ocean) | [Play](https://sudosanguinor.github.io/wowee/ocean/index.html) |
| Long Ago (dinosaurs and early life) | [`worlds/long-ago`](worlds/long-ago) | [Play](https://sudosanguinor.github.io/wowee/long-ago/index.html) |
| History | [`worlds/history`](worlds/history) | [Play](https://sudosanguinor.github.io/wowee/history/index.html) |
| Space | [`worlds/space`](worlds/space) | [Play](https://sudosanguinor.github.io/wowee/space/index.html) |
| Land Animals (by habitat or by kind) | [`worlds/land-animals`](worlds/land-animals) | [Play](https://sudosanguinor.github.io/wowee/land-animals/index.html) |
| Physical Science (forces, energy, light and sound, atoms, chemistry and great scientists; by topic or through time) | [`worlds/physical-science`](worlds/physical-science) | [Play](https://sudosanguinor.github.io/wowee/physical-science/index.html) |
| Music and Art (reading music, instruments, composers, the basics of art, kinds of art and great artists; by topic or through time) | [`worlds/music-art`](worlds/music-art) | [Play](https://sudosanguinor.github.io/wowee/music-art/index.html) |
| The Human Body (cells, bones and muscles, heart and lungs, food, brain, senses, staying well and body detectives; by body system or through time) | [`worlds/human-body`](worlds/human-body) | [Play](https://sudosanguinor.github.io/wowee/human-body/index.html) |

Photo and sound credits for each world are in `worlds/<world>/CREDITS.md`, generated from the
credit data inside each page.

## Why I made this

I realized that I missed what Encarta did for me as a kid. So I decided to make something sorta similar, but using open, free resources. The goal is to make this available to any kid who wants it. I'm particularly passionate about marine biology and history, and I feel that kids should be able to explore as they like in a friendly way without the data seeming dry. Yes, I used AI to make this. I totally understand if you do not wish to use a tool made with AI, but I feel it can be a very useful resource for us to make these sorts of ideas come to fruition, when they otherwise would stay ideas rattling in people's heads. If you want to contribute, feel free to reach out to me.

-sudoSanguinor

## Design principles

Wowee is designed to help kids think without feeding attention problems, and to work for kids with
learning differences. See [DESIGN.md](DESIGN.md) for the principles, the research behind them, and
the checklist every new world must pass.

## Layout

```
worlds.json          list of worlds, their artifact ids, and the artifact version last synced
worlds/<id>/         byte-for-byte copy of each artifact (index.html + photos/ or img/ + sounds/)
worlds/<id>/CREDITS.md  generated photo/sound credits
shared/calm.*        "Calm and comfy" settings, section wrap-ups and minimum text size, added to every world by the build
shared/learn.*       guess-first, talk-about-it and quiz second-try moments, added to every world by the build
brand/               the Wowee logo, favicons and app icons (see brand/README.md)
scripts/build.mjs    builds www/: copies worlds, makes links between worlds local, adds shared/, adds a home screen
scripts/credits.mjs  regenerates every CREDITS.md
scripts/verify.mjs   checks referenced media exist and every media file is credited
scripts/serve.mjs    no-dependency local web server for www/
Dockerfile           builds www/ and serves it with nginx
scripts/package.mjs  builds dist/Wowee.zip, the double-click download
.github/workflows/   after each change to main: rebuilds Wowee.zip on the "Latest download" release,
                     and publishes www/ to GitHub Pages
www/                 build output (not committed); this is what the iOS/Android app will load
docs/SYNC.md         how to pull new versions of a world from its artifact
docs/MOBILE.md       plan for wrapping www/ as an iOS and Android app
```

## Run it locally

**Easiest (no tech needed):** go to this repo's **Releases** page, open **Latest download**, and download
`Wowee.zip`. Unzip it (on Windows: right-click, "Extract All"), open the `Wowee` folder and double-click
**Open Wowee.html**. It opens in the web browser, with nothing to install, and works offline.
A fresh `Wowee.zip` is built automatically every time `main` changes.

**For developers, with Node (18 or newer, nothing to install):**

```
npm start
```

This builds `www/` and serves it at http://localhost:8080. Use `PORT=3000 npm start` for another port.

**With Docker:**

```
docker compose up --build
```

Then open http://localhost:8080. Stop it with Ctrl+C. (Without Compose: `docker build -t wowee . && docker run --rm -p 8080:80 wowee`.)

Re-run either command after pulling new world updates so `www/` is rebuilt.

## iOS and Android

The app wrapper loads the same `www/` folder that `npm start` serves, so what you see locally is what
the app will show. Setup steps are in [docs/MOBILE.md](docs/MOBILE.md).

## License

- **Code** (the scripts, build files and the code inside each world's page) is under the [MIT License](LICENSE).
- **Written content** (the encyclopedia text in each world) is under [Creative Commons Attribution-ShareAlike 4.0](LICENSE-CONTENT) (CC BY-SA 4.0).
- **Photos and sounds** are not covered by either license. Each keeps its own license, listed with its source and author in `worlds/<world>/CREDITS.md`.
