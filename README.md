# 0ni

A spatial universe in the browser. You drag to look around, scroll or fly to move, double-tap to teleport, and enter objects to pass into nested spaces. Files, notes and music live in the space as objects.

**Live page:** served by GitHub Pages from the `docs/` folder.

## What it does

- **Spaces inside spaces.** Entering a space fractures the view and reassembles the destination; the space you came from stays faintly visible behind it.
- **A vast space.** Colossal towers, rings, fractured platforms and floating stairs stand far off in the fog, generated endlessly in every direction.
- **Your files, in 3D.** Images, PDFs, notes, text and video open as panels floating in the space. PDFs are drawn with pdf.js, so they read on phones too.
- **Music.** A score generated for each space, your own tracks playing in the background, and a ring-shaped 3D player that drifts beside you.
- **Spotify.** Link your account to show and control what Spotify is playing (control needs Spotify Premium).
- **Private by design.** "My universe" is encrypted (AES-GCM, PBKDF2) and stored only in your browser. Nothing is sent anywhere except to Spotify, and only once you link it.

## Linking Spotify

1. Create an app at the Spotify developer dashboard and choose the Web API.
2. Add 0ni's exact page address as the app's Redirect URI. The Music menu in 0ni shows it with a Copy button.
3. Under User Management, add the email of your Spotify account.
4. In 0ni, open Music (the waveform button), paste the app's Client ID and choose Link Spotify.

## Building

The page is one self-contained HTML file. Sources are split so they can be edited:

| Path | What it is |
|---|---|
| `src/app.js` | All of 0ni's code |
| `src/style.css` | Styles |
| `src/shell.html` | The page around them, including its security policy |
| `assets/blobs.json` | Embedded textures and fonts |
| `vendor/` | pdf.js 3.11.174 (Apache-2.0, see `vendor/PDFJS-LICENSE`) |
| `original/` | The original page this work started from |

Run `python3 build.py` to write `docs/index.html` (served by Pages) and `dist/index.html`.
