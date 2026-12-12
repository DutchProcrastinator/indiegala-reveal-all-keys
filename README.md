# IndieGala: Reveal all keys in a bundle

A Tampermonkey / Violentmonkey userscript that adds a **"Reveal all"** button to each bundle in your IndieGala library. Clicking it reveals the Steam keys for that bundle only, instead of opening them one at a time.

## Features

- Adds a red **Reveal all** button at the top of every bundle list on `https://www.indiegala.com/library*`.
- Reveals only the keys in the bundle you clicked on.
- Skips items that are already revealed.
- Shows progress on the button (`Revealing 3/12...`) and a final count when done.
- Waits for IndieGala's own serial-key request to finish before starting the next one, and paces requests (about 0.8 s apart) to avoid hammering the site.
- Handles lazy-loaded bundle contents by watching the page for changes.

## Installation

1. Install a userscript manager such as [Tampermonkey](https://www.tampermonkey.net/) or Violentmonkey.
2. Open [`indiegala-reveal-all-keys.user.js`](indiegala-reveal-all-keys.user.js) on GitHub and click **Raw**. Your userscript manager will offer to install it.
3. Visit your IndieGala library (`https://www.indiegala.com/library`). The button appears above each bundle.

The script includes `@updateURL` and `@downloadURL` headers, so your userscript manager can check for and install new versions automatically.

## Usage

1. Open your IndieGala library and find a bundle.
2. Click **Reveal all** in that bundle.
3. Confirm the prompt. The script reports how many keys it will reveal.
4. Wait for the button to show `Done (N revealed)`.

> **Warning: revealing is irreversible.** Once a key is revealed, it can no longer be gifted or traded. The script asks for confirmation before it starts, but read the prompt carefully.

## How it works

IndieGala shows a "redeem" button for each unrevealed key. For each one, the script:

1. Clicks the item's open button to start the reveal dialog.
2. Clicks the confirm button in that dialog.
3. Waits, then moves to the next key.

It identifies IndieGala's page elements by their class names, so it may stop working if IndieGala changes its page structure.

## Requirements

- A userscript manager (Tampermonkey, Violentmonkey, or similar).
- An IndieGala account with bundles in your library.

## Contributing

Issues and pull requests are welcome. If IndieGala changes its markup and the button stops appearing or reveals nothing, please open an issue that includes the browser, the userscript manager, and the date you noticed the problem.

## License

Licensed under the [GNU General Public License v3.0 or later](LICENSE) (GPL-3.0-or-later).

This project is not affiliated with or endorsed by IndieGala.
