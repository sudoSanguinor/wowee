# Wowee logo

The Wowee logo is a coral wordmark with two sparkles, and a square app icon: a white W with a
sparkle on coral.

## How it was made

Every shape was written by hand as SVG code: the sparkles are simple four-pointed stars and the
icon is a rounded square. The letters are the Fredoka font turned into outlines. No AI image
generator was used, and the logo does not copy any artist's style.

## Font

Fredoka Bold, copyright 2016 The Fredoka Project Authors, released under the
[SIL Open Font License 1.1](https://openfontlicense.org/). The OFL allows using the font in a
logo. The letters are stored as shapes, so the files need no font installed. Fredoka is also the
heading font of every world.

## Colors

| Name | Hex | Used for |
|---|---|---|
| Coral | `#ff6b4a` | wordmark, icon background |
| Gold | `#f5a623` | sparkles on light backgrounds |
| Sand | `#ffd479` | sparkle on the icon |
| White | `#ffffff` | W on the icon |

## Files

| File | Use |
|---|---|
| `wowee-wordmark.svg` | the logo with the name, for headers and the home screen |
| `wowee-icon.svg` | rounded icon, used as the browser favicon |
| `wowee-icon-square.svg` | full-bleed square icon for app stores; the art sits inside the safe zone so iOS and Android can round or mask it |
| `favicon.ico`, `favicon-16.png`, `favicon-32.png` | favicons for older browsers |
| `apple-touch-icon.png` | 180 px, iPhone and iPad home screen |
| `icon-192.png`, `icon-512.png`, `icon-maskable-512.png` | Android and web app manifest |
| `app-icon-1024.png` | 1024 px source for App Store and Play Store icon sets |

`scripts/build.mjs` copies this folder to `www/brand/`, adds the favicon links to every page, and
writes `www/manifest.webmanifest`.
