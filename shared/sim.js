// Logic every school shares: who the applicant is, filling in the page, the
// self-typing password and the simulation notice.
// Nothing leaves the browser: the details live in sessionStorage only.

const store = {
  get(key, fallback) {
    try { return sessionStorage.getItem(key) || fallback; } catch { return fallback; }
  },
  set(key, value) {
    try { sessionStorage.setItem(key, value); } catch { /* storage blocked: defaults are used */ }
  },
};

const now = new Date();

function typePassword(field) {
  // Like IvyHub's simulators: 8 dots, one every 100 ms.
  setTimeout(() => {
    const typing = setInterval(() => {
      field.value += "x";
      if (field.value.length >= 8) clearInterval(typing);
    }, 100);
  }, 800);
}

// A made-up campus login: the applicant's initials and four digits.
function netId(name) {
  const initials = name.toLowerCase().split(/\s+/).map((part) => part.replace(/[^a-z]/g, "").charAt(0)).join("").slice(0, 3);
  const digits = 1000 + [...name].reduce((sum, c) => (sum * 31 + c.charCodeAt(0)) % 9000, 7);
  return `${initials || "jd"}${digits}`;
}

// School pages set <body data-school="id"> and define `shell` in their shell.js.
document.addEventListener("DOMContentLoaded", () => {
  const school = schools.find((s) => s.id === document.body.dataset.school);
  if (!school) return;

  document.body.insertAdjacentHTML("afterbegin", shell.header);
  document.body.insertAdjacentHTML("beforeend", `${shell.footer}
    <p class="sim-notice">Simulation only. Not affiliated with ${school.fullName}, and not a real admission decision.
      <a href="../../index.html">Change school or details</a></p>`);

  const name = store.get("name", "John Doe");
  const saved = store.get("round", "");
  const round = saved in school.rounds ? saved : Object.keys(school.rounds)[0];
  const text = {
    name,
    first: name.split(/\s+/)[0],
    email: store.get("email", "johndoe@example.com"),
    netid: netId(name) + (school.netidDomain || ""),
    today: now.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" }),
    // From August on, applicants are applying for the following fall.
    entry: now.getFullYear() + (now.getMonth() >= 7 ? 1 : 0),
    round: school.rounds[round],
  };
  document.querySelectorAll("[data-fill]").forEach((el) => {
    el[el.matches("input") ? "value" : "textContent"] = text[el.dataset.fill];
  });
  document.querySelectorAll("[data-round]").forEach((el) => { el.hidden = !el.dataset.round.split(" ").includes(round); });

  const password = document.querySelector("input[type=password]");
  if (password) typePassword(password);

  // Links copied from the real layout go nowhere.
  document.addEventListener("click", (e) => {
    if (e.target.closest('a[href="#"]')) e.preventDefault();
  });
});
