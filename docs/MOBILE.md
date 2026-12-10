# Plan: iOS and Android app

The worlds are plain HTML/CSS/JS with local media, so the simplest path is a web-view wrapper.
The repo is already shaped for that: `npm run build` produces `www/`, a single static folder
with a home screen and every world.

## Recommended: Capacitor

[Capacitor](https://capacitorjs.com) wraps a static web folder as a native iOS and Android app.
`capacitor.config.json` is already here and points at `www/`. When you're ready:

```
npm install @capacitor/core @capacitor/cli @capacitor/ios @capacitor/android
npm run build
npx cap add ios        # needs a Mac with Xcode
npx cap add android    # needs Android Studio
npx cap sync
npx cap open ios       # or: npx cap open android
```

Change `appId` in `capacitor.config.json` to a reverse-domain id you own before the first
store upload; it can't change after release.

## Things to sort out before store release

- **Offline fonts.** Long Ago and Space load Google Fonts from the web. Bundle the font files
  in `www/` so the app looks right with no connection.
- **Outside links.** Source and credit links open websites. For a kids' app (Apple's Kids
  category, Google's Families policy), put outside links behind a parent gate or open them in
  the system browser.
- **Saved progress.** Worlds remember what a child has seen with `localStorage`. That works in
  the web view, but the OS can clear it; move to Capacitor Preferences if it matters.
- **Audio.** Ocean plays recorded sounds; check playback starts after a tap on iOS.
- **Icons and splash screen.** Add with `@capacitor/assets`.
- **Privacy.** No accounts, ads or tracking today; keep it that way to simplify the kids'
  category review and privacy labels.
