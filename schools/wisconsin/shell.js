// The Student Center's red bar. It has no footer.
// The homepage shows the crest, and the pages behind a tile show a way back instead.

const shell = {
  header: `
  <header class="bar">
    <img class="crest" src="assets/crest.png" alt="University of Wisconsin-Madison">
    <a class="back" href="portal.html"><svg viewBox="0 0 10 16"><path d="M8 2 2 8l6 6"/></svg>Applicant Homepage</a>
    <a class="home" href="portal.html" aria-label="Home"><svg viewBox="0 0 20 20"><path d="M2 8.5 10 2l8 6.5V18H2z"/></svg></a>
    <details>
      <summary aria-label="Actions"><svg viewBox="0 0 4 20"><circle cx="2" cy="3" r="2"/><circle cx="2" cy="10" r="2"/><circle cx="2" cy="17" r="2"/></svg></summary>
      <a href="login.html">Sign Out</a>
    </details>
  </header>
  <div class="strip"></div>`,

  footer: "",
};
