// The connect.nyu.edu header and footer. shared/sim.js puts them on each page.

const links = (names) => names.map((name) => `<a href="#">${name}</a>`).join("");
const audiences = links(["Students", "Faculty", "Alumni", "Employees", "Community"]);

const shell = {
  header: `
  <header class="site-header">
    <div class="wrap top"><strong>Information For:</strong>${audiences}<a class="home" href="#">Login to NYU Home</a></div>
    <div class="bar"><div class="wrap">
      <span class="burger" aria-hidden="true">&#9776;</span>
      <img class="logo" src="assets/logo.png" alt="NYU">
      <nav>${links(["About NYU", "Admissions", "Academics", "University Life", "Research"])}</nav>
      <div class="search"><span>Search</span><i><svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></svg></i></div>
    </div></div>
    <div class="crumbs"><div class="wrap">
      <svg viewBox="0 0 24 24"><path d="M12 2 1 12h3v9h6v-6h4v6h6v-9h3l-4-3.700V3h-3v2.600z"/></svg>
      ${links(["NYU", "Admissions", "Undergraduate Admissions"])}
    </div></div>
  </header>`,

  footer: `
  <footer class="site-footer">
    <div class="wrap footer-menu">${links(["Search", "Campus Map", "Events", "Contact Us", "Give", "Copyright &amp; Fair Use", "Accessibility"])}</div>
    <div class="wrap footer-columns">
      <div>
        <h6>Connect with NYU</h6>
        <div class="social">
          <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M14 24V13h4l.6-4.500H14V5.700c0-1.3.4-2.2 2.2-2.200h2.500v-4A32 32 0 0 0 15-.7c-3.6 0-6 2.2-6 6.200v3H5V13h4v11z"/></svg></a>
          <a href="#" aria-label="Twitter"><svg viewBox="0 0 24 24"><path d="M24 4.600a10 10 0 0 1-2.8.8 5 5 0 0 0 2.1-2.7 10 10 0 0 1-3.1 1.2 4.9 4.9 0 0 0-8.4 4.500A14 14 0 0 1 1.7 3.100a4.9 4.9 0 0 0 1.5 6.6 5 5 0 0 1-2.2-.6 4.9 4.9 0 0 0 3.9 4.9 5 5 0 0 1-2.2.1 4.9 4.9 0 0 0 4.6 3.400A10 10 0 0 1 0 19.5 14 14 0 0 0 21.5 7a10 10 0 0 0 2.5-2.400z"/></svg></a>
          <a href="#" aria-label="Instagram"><svg class="line" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="12" cy="12" r="4.7"/><path d="M17.8 6.100v.2"/></svg></a>
          <a href="#" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><path d="M1 8h5v15H1zM3.5 1a2.6 2.6 0 1 1 0 5.2 2.6 2.6 0 0 1 0-5.200zM9 8h4.700v2c.7-1.3 2.4-2.5 4.8-2.5 4.5 0 5.5 3 5.5 7V23h-5v-7.500c0-1.8 0-4-2.5-4s-2.7 2-2.7 3.900V23H9z"/></svg></a>
        </div>
        <a class="more" href="#">+ More</a>
      </div>
      <div class="here"><h6>On this site</h6><div>${links(["About NYU", "Admissions", "Academics", "University Life", "Research"])}</div></div>
      <div class="campuses"><h6>Main campuses</h6>${links(["New York", "Abu Dhabi", "Shanghai"])}</div>
    </div>
    <div class="base"><div class="wrap">
      <div><strong>New York University</strong><span class="audiences">${audiences}</span></div>
      <div class="rights">Unless otherwise noted, all content copyright<br>New York University. All rights reserved.</div>
    </div></div>
  </footer>`,
};
