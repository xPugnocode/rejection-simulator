// Adsterra banners, for the pages outside schools/. Never on school pages.
// Put <aside class="ad" data-ad="banner"> or data-ad="box" everywhere one could go, away from buttons.
// The first is always used. Later ones are only used if the page is long enough to keep them apart.
const maxAds = 2;
const minGap = 500; // pixels between two ads

const units = {
  wide: { key: "5ee7019a217d6e8a0c1765af2a8a3a4e", width: 728, height: 90 },
  small: { key: "8bd60038691425b827a66b0bad06d21d", width: 320, height: 50 },
  box: { key: "857530055285a324f36884dd1d7ab423", width: 300, height: 250 },
};

function showAd(slot) {
  const unit = slot.dataset.ad === "box" ? units.box : slot.clientWidth >= units.wide.width ? units.wide : units.small;
  if (slot.clientWidth < unit.width) return slot.remove();
  const { key, width, height } = unit;

  // No sandbox: Adsterra's banners come out blank in one without allow-same-origin, and adding that
  // makes the sandbox useless. So an ad could redirect the page or read what is entered on it.
  const frame = document.createElement("iframe");
  Object.assign(frame, { title: "Advertisement", width, height });
  // The script tags are Adsterra's own code for the banner.
  frame.srcdoc = `<!DOCTYPE html><style>body { margin: 0; overflow: hidden; }</style><body>
<script>atOptions = { key: "${key}", format: "iframe", height: ${height}, width: ${width}, params: {} };<\/script>
<script data-cfasync="false" src="https://bauval.org/22/${key}"><\/script>
<script>
  // Tell the page whether an ad turned up.
  addEventListener("load", () => setTimeout(() => {
    parent.postMessage([...document.body.children].some((el) => el.offsetHeight > 1) ? "ad" : "no ad", "*");
  }, 5000));
<\/script>`;
  // No ad: take the empty space away. A blocked script ends up here too.
  addEventListener("message", (e) => {
    if (e.source === frame.contentWindow && e.data === "no ad") slot.remove();
  });
  const label = document.createElement("small");
  label.textContent = "Advertisement";
  slot.append(label, frame);
}

// Only on the real site, so copies and local testing don't run up views. Add #ads to the address to test.
const live = location.hostname === "rejection.is-cool.dev" || location.hash === "#ads";
const shown = [];
for (const slot of document.querySelectorAll(".ad")) {
  const last = shown.at(-1);
  const fits = !last || slot.getBoundingClientRect().top - last.getBoundingClientRect().bottom >= minGap;
  if (!live || !fits || shown.length === maxAds) { slot.remove(); continue; }
  showAd(slot);
  if (slot.isConnected) shown.push(slot); // showAd removes a slot that is too narrow
}
