# WashApp

[Open WashApp](https://valthras.github.io/WashApp/) for a guide to the Electrolux EWS1266CI. Search by garment or stain in English or Czech, see which buttons to press, and check when a wash should finish.

## Install on your phone

- **iPhone** — Open the link in Safari. Tap **Share → Add to Home Screen**, leave **Open as Web App** enabled if offered, and tap **Add**.
- **Android** — Open the link in Chrome. Tap **Install** in the guide if available, or choose **Add to Home screen → Install** in the browser menu.

Launch the installed app once while online and let it load. The guide, diagrams, calculator and fonts work offline. The two linked manuals require internet access. Active wash times are stored in the browser on your device.

## Develop and publish

The site is plain HTML, CSS and JavaScript. From the repository root, run `python3 -m http.server 4174 --bind 127.0.0.1` and open the local server in a browser. Use localhost or HTTPS for the service worker.

GitHub Pages serves the root of the `gh-pages` branch. Keep file references relative so they work under `/WashApp/`. When publishing changes to cached files, increment the version in `sw.js` and add any new offline assets to its file list. After an update downloads, close all open copies of the app and reopen it to use the new cache.

After testing and committing a release on `main`, run `git push origin main main:gh-pages` to publish the same revision to both branches. Check **Actions → pages build and deployment** on GitHub for the result.

## Offline check

Load the site in a fresh browser profile. Confirm the service worker controls the page, open **Running**, and type `1.49`. Switch the browser offline and reload. The same finish time should appear. On **Wash**, search for `ručník` to open the towel settings. Check the dial, display and doses.

The Latin and Latin Extended fonts are bundled from Fontsource 6.0.2 under the SIL Open Font License. See the licenses for [Archivo](fonts/archivo-LICENSE.txt) and [IBM Plex Mono](fonts/ibm-plex-mono-LICENSE.txt).
