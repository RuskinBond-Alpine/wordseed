# The Wordseed iPhone and iPad app

This folder wraps the website in an app with [Capacitor](https://capacitorjs.com/). The app holds its own copy of the site, so it works offline. It also adds a daily word notification and the iOS share sheet, and keeps saved words in the app's own storage.

The website does not use anything in this folder.

| File | What it does |
| --- | --- |
| `build.mjs` | Copies the site into `www/` and adds `native.js` |
| `native.js` | Notifications, sharing and saved words on iOS |
| `capacitor.config.json` | The app's name and ID |
| `ios/` | The Xcode project |
| `art/icon.html` | Draws the app icon |

## Build it

You need Node 22 or later, and a Mac with Xcode 26 or later.

```
npm ci
npm run sync
npx cap open ios
```

Run `npm run sync` again after any change to the site. `npm ci` and `npm run sync` also work on Windows and Linux; only Xcode needs a Mac. The "iPhone app" workflow in GitHub Actions builds the app on a Mac and opens it in a simulator.

## Before each upload

- Raise `MARKETING_VERSION` for a new release, and `CURRENT_PROJECT_VERSION` for every upload.
- The app ID, `io.github.ruskinbondalpine.wordseed`, cannot be changed after the first upload.
