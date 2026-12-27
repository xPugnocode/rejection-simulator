// Adsterra ads, for the pages outside schools/. Never on school pages.
// Put <aside class="ad" data-ad="..."> everywhere one could go, away from buttons:
//   banner  the widest one that fits
//   side    a tall one to the right of the text, only on wide screens
//   short   the same, half as tall
//   box     300x250
//   native  a row of ads as wide as the page and as tall as Adsterra makes it
// Add data-only="wide" or data-only="narrow" to keep a spot to computers or to phones and tablets.
// Spots are used from the top down while they are far enough apart. A page too short for that
// still gets minAds, taken from the bottom up.
const room = document.querySelector("header").clientWidth; // as wide as the page's content
const wide = room >= 800;
const minAds = wide ? 3 : 2;
const maxAds = 3;
const minGap = 500; // pixels between two ads

const banners = [
  { key: "5ee7019a217d6e8a0c1765af2a8a3a4e", width: 728, height: 90 },
  { key: "851aef26f8f5272f555473f6775d3f73", width: 468, height: 60 },
  { key: "8bd60038691425b827a66b0bad06d21d", width: 320, height: 50 },
];
const short = { key: "23c4c9fbe9329fba4006ae6233c69443", width: 160, height: 300 };
const side = { key: "c243000e950334880a6db991a6696173", width: 160, height: 600 };
const box = { key: "857530055285a324f36884dd1d7ab423", width: 300, height: 250 };
const native = { key: "db4346d8366a7b654a01c44d626e36e3", width: "100%", height: 250 }; // the height until it loads

function pickUnit({ ad: kind, only }) {
  if (only && only !== (wide ? "wide" : "narrow")) return null;
  if (kind === "native") return native;
  if (kind === "side") return wide ? side : null;
  if (kind === "short") return wide ? short : null;
  return (kind === "box" ? [box] : banners).find((unit) => unit.width <= room);
}

function showAd(slot, unit) {
  const { key, width, height } = unit;
  // Adsterra's own code for the ad.
  const code = unit === native
    ? `<script async fetchpriority="high" data-cfasync="false" src="https://bauval.org/21/${key}"><\/script><div id="container-${key}"></div>`
    : `<script>atOptions = { key: "${key}", format: "iframe", height: ${height}, width: ${width}, params: {} };<\/script>
<script data-cfasync="false" src="https://bauval.org/22/${key}"><\/script>`;

  // No sandbox: Adsterra's banners come out blank in one without allow-same-origin, and adding that
  // makes the sandbox useless. So an ad could redirect the page or read what is entered on it.
  const frame = document.createElement("iframe");
  Object.assign(frame, { title: "Advertisement", width, height });
  frame.srcdoc = `<!DOCTYPE html><style>body { margin: 0; overflow: hidden; }</style><body>
${code}
<script>
  // Tell the page how tall the ad is, and whether one turned up.
  new ResizeObserver(() => parent.postMessage(document.body.offsetHeight, "*")).observe(document.body);
  addEventListener("load", () => setTimeout(() => {
    parent.postMessage([...document.body.children].some((el) => el.offsetHeight > 1) ? "ad" : "no ad", "*");
  }, 5000));
<\/script>`;
  addEventListener("message", (e) => {
    if (e.source !== frame.contentWindow) return;
    // No ad: take the empty space away. A blocked script ends up here too.
    if (e.data === "no ad") slot.remove();
    if (unit === native && e.data > 1) frame.height = e.data;
  });
  const label = document.createElement("small");
  label.textContent = "Advertisement";
  slot.append(label, frame);
}

function placeAds(slots) {
  const spare = [];
  let shown = 0;
  let last;
  for (const slot of slots) {
    const unit = pickUnit(slot.dataset);
    if (!unit) { slot.remove(); continue; }
    const gap = last ? slot.getBoundingClientRect().top - last.getBoundingClientRect().bottom : Infinity;
    if (shown < maxAds && gap >= minGap) {
      showAd(slot, unit);
      last = slot;
      shown++;
    } else {
      slot.hidden = true; // so its margins don't count in the next gap
      spare.push([slot, unit]);
    }
  }
  for (; shown < minAds && spare.length; shown++) {
    const [slot, unit] = spare.pop();
    slot.hidden = false;
    showAd(slot, unit);
  }
  for (const [slot] of spare) slot.remove();
}

// Only on the real site, so copies and local testing don't run up views. Add #ads to the address to test.
const slots = document.querySelectorAll(".ad");
if (location.hostname === "rejection.is-cool.dev" || location.hash === "#ads") placeAds(slots);
else for (const slot of slots) slot.remove();
