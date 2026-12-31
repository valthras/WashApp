# WashApp

[Open WashApp](https://valthras.github.io/WashApp/) on your phone. The app is a pocket guide for the Electrolux EWS1266CI, with 20 wash profiles and all 14 dial programs. It does not connect to or control the washer.

## Install

- **iPhone** — In Safari, tap **Share → Add to Home Screen**, leave **Open as Web App** enabled if offered, and tap **Add**.
- **Android** — In Chrome, choose **Add to Home screen → Install**. Some browsers also offer an install button in WashApp’s settings.

Launch the installed app once online and wait for the offline indicator in the top bar. The guide, diagrams, calculator and fonts work offline. The linked manuals require internet access. If you're upgrading from the first release, open it online, close all copies and reopen it. Subsequent updates offer an **Update now** button when ready. You can also check for updates in **Settings**.

## Use it

- Start with [How washing works](https://valthras.github.io/WashApp/#learn) in **Guide**. An illustrated wash, rinse and spin sequence leads to 12 chapters on fabrics, temperature, spin, duration, detergent, colours, mixing clothes, water, hygiene, drying, myths and making clothes last.
- Open **Why these settings?** in any wash or Builder recommendation to see why the app chose the program, temperature, spin and care steps. Tap **Try other settings** to compare that load in the [settings simulator](https://valthras.github.io/WashApp/#simulator).
- Change the fabric, temperature or spin speed to explore likely effects on cleaning, drying time, heating energy, fading and wear. Tap a result for the related chapter, then go back to your comparison. **Use example** restores the selected garment’s starting settings. The simulator leaves your wash plan unchanged. Some comparisons exceed the selected program’s range and are flagged. Check the care label and the settings offered on the machine.
- Search in English or Czech for a garment, stain or error code. Try **black wool socks**, **blood on sheets**, **ručník** or **E20**. Tap the heart to pin a wash.
- In **Builder**, select your items. The app groups compatible profiles and flags separate washes. Set each group’s dry weight and soil level. Save a named preset for next time. Always follow the garment’s care label.
- In [After the gym](https://valthras.github.io/WashApp/#gym), choose **Remind me after workouts** to download a weekly calendar reminder. Pick the days and your usual arrival time, import the file on your phone and check the alert. Manage reminders in your calendar. WashApp does not store your workout schedule. If you wash later, turn damp gear inside out, hang it up and let it dry before putting it in the basket.
- Select **Dark gym T-shirts** and **Dark gym bottoms** in Builder. Lightly worn, colourfast pieces can join compatible dark tees and trunks. Choose **Sweaty** for a rinse or optional 30-minute soak before your usual wash. Choose **Still smells after drying** for a separate, full Syntetické wash at 30°C and 800 rpm if the labels allow. Select just the affected pieces. You can also start a shirt rewash directly from **After the gym**. A single soak timer can run alongside your machine timer.
- In **Cotton T-shirts**, choose regular cotton, Pima or both for each colour. Selecting all four gives two washes. Black tees use **Jeans** and white tees use **Bavlna**. Adding Pima sets that colour’s load to 30°C and 800 rpm. Regular tees alone use 1,000 rpm at 30°C for black or 40°C for white.
- Select **Light socks** with regular white or white Pima tees in [Builder](https://valthras.github.io/WashApp/#build). Lightly worn, colourfast socks can join the tees in a mesh bag. Choose **Sweaty or visibly dirty** to soak just the socks in lukewarm water. Use **Start 30 min soak**, rinse well, then tap **Rinsed · open main wash**. Keep socks that release dye away from the whites. For heavy soil or hygiene concerns, use a separate full cycle at 60°C only if every sock label permits it. Otherwise lower the temperature to match the labels.
- Look for preparation tips under the suggested program. They change with your selection, including advice for new denim, Pima cotton, towels, bedding and sportswear.
- Under **Settings**, choose English or Czech, appearance, water hardness and products. Enter your own bottle’s doses by weight, soil level and water hardness. The initial Persil Sensitive values are from the supplied guide for normal soil in soft or medium water. Check the current bottle. The app leaves unknown doses blank. Wool and silk require appropriate specialist products.
- For a cost estimate, enter the price per litre and utility rates in Kč/kWh and Kč/m³. Expand **Cost per wash** to enter or override consumption in kWh and litres. Guide figures are full-load estimates for matching programs and temperatures. The total excludes additives and appears only when all inputs are available.
- Follow the preparation and dosing checklist, then the highlighted controls on the machine. Tap **Enlarge** and swipe to inspect the panel.
- Start the timer with the remaining time on the display. Enter **1.49** for 1 hour 49 minutes. Pick **Today** or **Tomorrow** for a departure. Check the display again after 15 minutes. A timer uses the saved finish time and catches up when the app reopens. **Calendar reminder** downloads an ICS event. Import it and check the alert in your calendar. Change or remove the event there if the estimate changes.
- Use **Mark done** to record a wash and see the monthly total for priced washes. In **Care**, log when maintenance was last done and see the next suggested date.
- The soak timer works alongside the wash timer. Both resume after an offline restart. For an alert while WashApp is closed, import the relevant calendar reminder and enable its alert.
- Settings, favourites, presets, maintenance dates, active timers and up to 100 completed washes are stored locally in the current browser or installed app. There is no account or automatic sync. Use **Settings → Export backup** before switching phones, clearing site data or removing the app. **Restore** checks the JSON file and asks before replacing saved data. Keep backups private.

The interface, wash instructions and concise reference are available in English and Czech. The full original reference is in English. Product examples in that reference are independent of your saved settings.

## Develop and publish

Use Node.js 22 or later for the checks, and Python 3 for the local server. No dependency installation or bundler is required.

1. Run `npm start` and open `http://127.0.0.1:4174/`. Use localhost or HTTPS for the service worker.
2. After editing runtime files, run `npm run cache` to regenerate the list of offline assets and their revision in `sw.js`. Keep references relative so they work under `/WashApp/`.
3. Run `npm test`. It checks search, compatibility, program limits, dosing, cost estimates, timing, calendar events, maintenance dates, backup validation, migration and the offline asset list.
4. Commit the changes including `sw.js` and push to `main`. [Test and publish WashApp](.github/workflows/publish.yml) runs the tests and updates `gh-pages` only if they pass. GitHub Pages serves the root of that branch. Check **Actions → pages build and deployment** on GitHub for the final deployment.

If Actions is unavailable, `npm run publish:pages` from a clean checkout runs the checks and pushes the intended release commit atomically to both branches.

For a manual offline check, start a timer, wait for the offline indicator, disable the network and reload. Confirm the same finish time appears. Open a saved wash, check the dial and switch languages.

The local fonts are bundled from Fontsource 6.0.2 under the SIL Open Font License. See the licenses for [Archivo](fonts/archivo-LICENSE.txt) and [IBM Plex Mono](fonts/ibm-plex-mono-LICENSE.txt).
