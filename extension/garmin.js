// Adds an "Export to Strava" button on Garmin Connect course pages.
const STRAVA_ROUTE_BUILDER = "https://www.strava.com/maps/create";
const captured = {}; // courseId -> course JSON seen by garmin-hook.js

window.addEventListener("message", (e) => {
  if (e.source === window && e.data?.type === "GGX_COURSE") captured[e.data.id] = e.data.data;
});

const courseIdFromUrl = () => /\/course\/(\d+)/.exec(location.pathname)?.[1];

const apiHeaders = () => {
  const csrf = document.querySelector('meta[name="csrf-token"]')?.content;
  return { Accept: "application/json", ...(csrf && { "connect-csrf-token": csrf }) };
};

// Fallback when the page hasn't (yet) loaded the course itself.
async function fetchCourse(id) {
  if (captured[id]) return captured[id];
  const headers = apiHeaders();
  const candidates = [
    `/gc-api/course-service/course/${id}`,
    `/modern/proxy/course-service/course/${id}`,
    `/proxy/course-service/course/${id}`,
    `/course-service/course/${id}`,
  ];
  for (const path of candidates) {
    try {
      const res = await fetch(path, { credentials: "include", headers });
      if (!res.ok) continue;
      const data = await res.json();
      if (Array.isArray(data?.geoPoints) && data.geoPoints.length) return data;
    } catch {}
  }
  throw new Error("Could not load course data. Reload the course page and try again.");
}

// Garmin type key (e.g. "gravel_cycling", "trail_running") for the course.
// Strava reads it from <trk><type> to preset the route's sport. Best effort.
async function fetchTypeKey(course) {
  if (course.activityTypePk == null) return null;
  try {
    const res = await fetch("/gc-api/activity-service/activity/activityTypes", { credentials: "include", headers: apiHeaders() });
    const types = await res.json();
    return types.find((t) => t.typeId === course.activityTypePk)?.typeKey ?? null;
  } catch {
    return null;
  }
}

const esc = (s) =>
  String(s ?? "").replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" })[c]);

function toGpx(course, typeKey) {
  const name = course.courseName || `Garmin course ${course.courseId}`;
  const ele = (p) => (p.elevation != null ? `<ele>${p.elevation}</ele>` : "");
  const wpts = (course.coursePoints || [])
    .filter((p) => p.lat != null && p.lon != null)
    .map((p) => `  <wpt lat="${p.lat}" lon="${p.lon}">${ele(p)}<name>${esc(p.name)}</name><type>${esc(p.pointType)}</type></wpt>`)
    .join("\n");
  const trkpts = course.geoPoints
    .map((p) => `      <trkpt lat="${p.latitude}" lon="${p.longitude}">${ele(p)}</trkpt>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Garmin Course to Strava" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata><name>${esc(name)}</name></metadata>
${wpts}
  <trk>
    <name>${esc(name)}</name>${typeKey ? `\n    <type>${esc(typeKey)}</type>` : ""}
    <trkseg>
${trkpts}
    </trkseg>
  </trk>
</gpx>
`;
}

const fileName = (course) =>
  `${(course.courseName || `garmin-course-${course.courseId}`).replace(/[^\w\- ]+/g, "").trim() || "course"}.gpx`;

function download(gpx, name) {
  const url = URL.createObjectURL(new Blob([gpx], { type: "application/gpx+xml" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

async function run(sendToStrava, btn) {
  const id = courseIdFromUrl();
  const label = btn.textContent;
  btn.disabled = true;
  btn.textContent = "Working…";
  try {
    const course = await fetchCourse(id);
    const gpx = toGpx(course, await fetchTypeKey(course));
    const name = fileName(course);
    download(gpx, name);
    if (sendToStrava) {
      await chrome.storage.local.set({ pendingGpx: { gpx, name, ts: Date.now() } });
      window.open(STRAVA_ROUTE_BUILDER, "_blank");
    }
  } catch (err) {
    alert(err.message);
  } finally {
    btn.disabled = false;
    btn.textContent = label;
  }
}

function makeButton(text, color, onClick) {
  const b = document.createElement("button");
  b.textContent = text;
  b.style.cssText = `padding:10px 14px;border:0;border-radius:6px;background:${color};color:#fff;font:600 14px system-ui;cursor:pointer;box-shadow:0 2px 6px rgba(0,0,0,.25)`;
  b.addEventListener("click", () => onClick(b));
  return b;
}

const panel = document.createElement("div");
panel.style.cssText = "position:fixed;right:20px;bottom:20px;z-index:2147483647;display:none;gap:8px";
panel.append(
  makeButton("Download GPX", "#555", (b) => run(false, b)),
  makeButton("Export to Strava", "#fc4c02", (b) => run(true, b)),
);
document.documentElement.append(panel);

// Garmin Connect is a SPA, so poll the URL to show/hide the panel.
setInterval(() => (panel.style.display = courseIdFromUrl() ? "flex" : "none"), 500);
