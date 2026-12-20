const shell = {
  header: `
  <header class="site-header">
    <img src="assets/logo.svg" alt="Duke Undergraduate Admissions">
    <nav>${links(["Our Students", "Campus Life", "Financial Support"])}</nav>
    <div class="actions">${links(["Visit", "Apply"])}</div>
  </header>`,

  footer: `
  <footer class="site-footer"><b>&copy; DUKE.EDU</b><nav>${links(["Counselors", "Families", "Resources", "FAQs", "Contact"])}</nav><div class="social">${social(["facebook", "instagram", "twitter", "youtube"])}</div></footer>`,
};
