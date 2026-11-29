// On Strava, feed the pending GPX into the first file upload input that appears
// (route builder's "upload GPX"). If Strava's UI changed and no input shows up,
// the GPX was also downloaded, so the user can upload it manually.
const MAX_AGE_MS = 10 * 60 * 1000;

chrome.storage.local.get("pendingGpx").then(({ pendingGpx }) => {
  if (!pendingGpx || Date.now() - pendingGpx.ts > MAX_AGE_MS) return;

  const banner = document.createElement("div");
  banner.textContent = `Garmin course "${pendingGpx.name}" ready: click the Upload GPX icon (↑) at the top of the map and it will be filled in automatically.`;
  banner.style.cssText =
    "position:fixed;left:50%;top:12px;transform:translateX(-50%);z-index:2147483647;padding:10px 16px;border-radius:6px;background:#fc4c02;color:#fff;font:600 14px system-ui;box-shadow:0 2px 8px rgba(0,0,0,.3)";
  document.documentElement.append(banner);

  const tryFill = () => {
    const input = document.querySelector('input[type="file"]');
    if (!input) return false;
    const dt = new DataTransfer();
    dt.items.add(new File([pendingGpx.gpx], pendingGpx.name, { type: "application/gpx+xml" }));
    input.files = dt.files;
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
    chrome.storage.local.remove("pendingGpx");
    banner.textContent = "GPX imported. Review the route and click Save.";
    setTimeout(() => banner.remove(), 6000);
    return true;
  };

  if (tryFill()) return;
  const obs = new MutationObserver(() => tryFill() && obs.disconnect());
  obs.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(() => obs.disconnect(), MAX_AGE_MS);
});
