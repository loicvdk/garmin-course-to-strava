<p align="center">
  <img src="docs/banner.png" alt="Garmin Course → Strava" width="720">
</p>

<p align="center">
  <b>Got a Garmin Connect course link from a friend? Get it into Strava in one click.</b><br>
  Chrome extension · Windows and macOS · free · nothing leaves your browser
</p>

<p align="center">
  <a href="https://github.com/loicvdk/garmin-course-to-strava/releases/latest/download/garmin-course-to-strava.zip"><b>⬇ Download</b></a>
  &nbsp;·&nbsp;
  <a href="#install-5-minutes-no-technical-skills-needed">Install guide</a>
  &nbsp;·&nbsp;
  <a href="#questions">Questions</a>
</p>

---

Garmin Connect's own GPX export for courses is unreliable, so getting a friend's route into Strava
often ends in a dead download button. **Garmin Course → Strava** adds two buttons to every Garmin Connect
course page. One saves a proper `.gpx` file. The other also opens Strava's route builder with the file
ready to import.

<p align="center">
  <img src="docs/steps.png" alt="1. Open the course · 2. Click Export to Strava · 3. Import and save" width="900">
</p>

## What you get

| Button | What it does |
|---|---|
| **Download GPX** | Saves the course as a `.gpx` file (track, elevation, waypoints, sport type). Works with Strava, Komoot, Wahoo, RideWithGPS and others. |
| **Export to Strava** | Saves the same file **and** opens Strava's route builder. Click Strava's *Upload GPX* icon and the file is already filled in. |

The sport type comes along too: a gravel or road course shows up in Strava as a ride, a trail run as a
trail run, a hike as a hike.

## Install (5 minutes, no technical skills needed)

This extension isn't in the Chrome Web Store, so you add it by hand. You only do this once.

### 1. Download

Click **[Download garmin-course-to-strava.zip](https://github.com/loicvdk/garmin-course-to-strava/releases/latest/download/garmin-course-to-strava.zip)**.
The file lands in your **Downloads** folder.

### 2. Unzip it

- **Mac:** double-click the zip file. A folder called `garmin-course-to-strava` appears next to it.
- **Windows:** right-click the zip file → **Extract All…** → **Extract**. A folder called
  `garmin-course-to-strava` opens.

> [!IMPORTANT]
> Move that folder somewhere it can stay, for example your **Documents** folder.
> Chrome loads the extension from this folder every time it starts, so if you delete it, the extension stops working.

### 3. Open Chrome's extension page

In Chrome, click the **three dots ⋮** at the top right → **Extensions** → **Manage Extensions**.

<sub>Shortcut: type <code>chrome://extensions</code> in the address bar and press Enter.</sub>

### 4. Switch on Developer mode

At the **top right** of the Extensions page, turn on the **Developer mode** switch.
A new row of buttons appears at the top left.

<sub>"Developer mode" only means Chrome lets you add extensions from a folder. It doesn't change anything else.</sub>

### 5. Load the extension

1. Click **Load unpacked** (top left).
2. In the window that opens, go to the `garmin-course-to-strava` folder from step 2.
3. Select the folder (click it once, don't open it) and click **Select** (Mac: **Open**).

**Garmin Course → Strava** now appears in your list of extensions with the little bike logo. ✅

> [!TIP]
> Got the error *"Manifest file is missing or unreadable"*? You picked the wrong folder. Pick the folder
> that directly contains a file called `manifest.json`. On Windows that's sometimes one folder deeper:
> `garmin-course-to-strava\garmin-course-to-strava`.

### 6. Log in

Make sure you're logged in to **Strava** in Chrome. A Garmin account is only needed for courses
that aren't public.

**Done.** Any Garmin Connect course page you open from now on shows the two buttons.
Pages that were already open need a reload first.

<details>
<summary><b>Using Microsoft Edge or Brave instead of Chrome?</b></summary>
<br>

Same steps, different address:

- **Edge:** go to `edge://extensions`, turn on **Developer mode** (left side), click **Load unpacked**.
- **Brave:** go to `brave://extensions`, turn on **Developer mode** (top right), click **Load unpacked**.

</details>

## How to use it

1. Open the Garmin Connect course link, e.g. `https://connect.garmin.com/app/course/532421780`.
2. Wait for the map to load. Two buttons appear in the **bottom-right corner**.
3. Click **Export to Strava**. The `.gpx` file downloads and Strava's route builder opens in a new tab,
   with an orange bar at the top saying the course is ready.
4. In Strava, click the **Upload GPX** icon (circle with an arrow ↑, in the toolbar at the top of the map).
   The file is already filled in. If Strava asks for a *Route Type*, pick one.
5. Click **Import GPX**, check the route on the map, then click **Save Route**.

Prefer to do it yourself, or use another app? Click **Download GPX** and upload the file wherever you like.

## Questions

**I don't see the buttons.**
Reload the Garmin page. The buttons only show on **course** pages (the address contains `/course/`),
not on activities or other pages. Also check the extension is switched on at `chrome://extensions`.

**"Could not load course data."**
The course may be private. Log in to Garmin Connect with an account that can see it, reload, and try again.

**The file isn't filled in on Strava.**
Strava may have changed its page. Click *Choose File* in Strava's import window and pick the `.gpx`
file from your Downloads folder. It's the same file.

**The route in Strava is a bit different from the Garmin one.**
Strava fits imported routes to its own map of roads and paths, which can shift the distance.
Check it before saving. Switching on **Manual mode** in Strava's route builder may keep it closer to the original.

**Chrome shows a warning about developer mode extensions.**
That's normal for extensions added by hand. Keep the extension on.

**How do I update?**
Download the new zip, unzip it, and replace the contents of your old folder with the new files.
Then click the **↻** (reload) icon on the extension's card at `chrome://extensions`.

**How do I remove it?**
At `chrome://extensions`, click **Remove** on the extension's card. Then delete the folder.

## Privacy

No servers, no accounts, no analytics. The extension reads the course data that the Garmin page already
loads with your own session and builds the GPX file **in your browser**. To hand the file over to Strava it
is kept briefly in Chrome's local extension storage, and deleted once it's been imported (or after 10 minutes).

---

<sub>Not affiliated with or endorsed by Garmin or Strava. Garmin Connect is a trademark of Garmin Ltd.;
Strava is a trademark of Strava, Inc. They are named only to describe what this tool works with.</sub>

---

## For developers

Plain JavaScript, Manifest V3, no build step and no dependencies. Project brief: [`GUIDELINES.md`](GUIDELINES.md).

```
extension/
  manifest.json
  garmin-hook.js     runs in the Garmin page's own context: captures the course JSON the page loads
  garmin.js          the two buttons, GPX builder (track, elevation, waypoints, sport type), download
  strava.js          on strava.com/maps/*: fills the pending GPX into the Upload GPX file input
  icons/             logo.svg (source) and the PNG sizes Chrome uses
docs/art/            HTML sources of the README images
scripts/
  package.sh         builds dist/garmin-course-to-strava.zip
  render-art.sh      re-renders README images and icons with headless Chrome
```

**How it works**

- Garmin's broken export is never used. `garmin-hook.js` watches the page's request to
  `/gc-api/course-service/course/<id>` and passes the JSON (`geoPoints`, `coursePoints`, `activityTypePk`)
  to `garmin.js`. If it missed it, `garmin.js` fetches the same endpoint itself (needs the page's
  `connect-csrf-token`).
- The sport type is Garmin's own `typeKey` (e.g. `gravel_cycling`), written to `<trk><type>`. Strava's
  importer understands these keys directly.
- Strava's public API has no endpoint for creating routes (only activities, which need timestamps), so the
  import goes through the route builder's *Upload GPX* dialog: `strava.js` waits for its
  `input[type=file][accept=.gpx]` and sets the file with a `DataTransfer`.

**Develop:** *Load unpacked* on the `extension/` folder. After a change, click reload on the extension card,
then reload the Garmin/Strava tabs.

**Release**

1. Bump `version` in `extension/manifest.json`.
2. `./scripts/package.sh` → `dist/garmin-course-to-strava.zip`.
3. `gh release create v<version> dist/garmin-course-to-strava.zip`. Keep the zip name the same so the
   download link in this README always points at the latest version.
