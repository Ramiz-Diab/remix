# Arabic Remix

A demo store for Arabic remixes, in English and Arabic. Visitors can play a preview, fill a cart and place a demo order.

**Live:** https://remix-five-tau.vercel.app

![Arabic Remix](public/share.png)

## Highlights

- **Covers drawn in code.** Every remix has its own eight-pointed star pattern, made as SVG with no image files.
- **A hex field that follows the music.** Each clip's sound levels are measured ahead of time, so the hexagons light up with its real bass and treble. Pressing the strip jumps to that moment.
- **One shared player.** It keeps playing between pages, and only one preview plays at a time.
- **Two languages.** English and Arabic, with the layout mirrored for right-to-left reading.
- **Orders that fail safely.** The thank-you page appears only once the database confirms the order. A slow connection or a refusal is explained, and the cart is kept.

## Built with

React 19, React Router 7, Firebase Firestore, and plain CSS. Hosted on Vercel.

## Run it

```bash
npm install
npm start
```

The Firebase web settings are in `.env`. They identify the project and are not secrets; `firestore.rules` decides what visitors may do.

To try orders without touching the real database, start the Firestore emulator (needs the Firebase CLI and Java 21 or newer):

```bash
firebase emulators:start --only firestore --project demo-remix
```

Then start the site with `REACT_APP_FIREBASE_PROJECT_ID=demo-remix` and `REACT_APP_FIRESTORE_EMULATOR_PORT=8085`. The emulator starts with no remixes.

## Where things are

| Path | What it holds |
|:--|:--|
| `src/components/Pattern` | The star pattern, covers and logo |
| `src/components/HexField` | The hex field that lights up with the music |
| `scripts/make_preview.py` | Cuts a preview and measures its sound levels |
| `src/contexts` | Catalogue, cart, language and player |
| `src/lib/orders.js` | Building and saving a demo order |
| `src/lib/strings.js` | All text, in both languages |
| `firestore.rules` | What visitors may read and write |

## Add a remix

1. In Firestore, add a document to `remix` with a `name` written as `Artist - Title`, and optionally `price` and `description`.
2. Run `python scripts/make_preview.py <document id> <song file>`. It needs ffmpeg and numpy, and writes the 30-second clip with its sound levels to `public/previews`.

## What is not real

This is a portfolio project. Prices and contact details are examples, no payment is taken, and the name, email and phone typed at checkout are never saved or sent. The original songs belong to their owners.
