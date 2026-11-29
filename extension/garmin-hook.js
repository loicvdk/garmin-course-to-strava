// Runs in the page's own JS context. Garmin's internal API paths change often,
// so instead of guessing them we watch the course JSON the page itself loads
// and hand it to garmin.js via postMessage.
(() => {
  const COURSE_RE = /course-service\/course\/(\d+)(?:[/?]|$)/;

  const forward = (url, text) => {
    const m = COURSE_RE.exec(url);
    if (!m) return;
    try {
      const data = JSON.parse(text);
      if (Array.isArray(data?.geoPoints) && data.geoPoints.length) {
        window.postMessage({ type: "GGX_COURSE", id: m[1], data }, location.origin);
      }
    } catch {}
  };

  const origFetch = window.fetch;
  window.fetch = async function (input, init) {
    const res = await origFetch.apply(this, arguments);
    const url = typeof input === "string" ? input : input?.url || "";
    if (COURSE_RE.test(url)) res.clone().text().then((t) => forward(url, t)).catch(() => {});
    return res;
  };

  const origOpen = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (method, url) {
    this.addEventListener("load", () => {
      if (this.responseType === "" || this.responseType === "text") forward(String(url), this.responseText);
      else if (this.responseType === "json") forward(String(url), JSON.stringify(this.response));
    });
    return origOpen.apply(this, arguments);
  };
})();
