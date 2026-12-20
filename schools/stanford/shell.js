const shell = {
  header: `
  <header>
    <div class="site-header"><img src="assets/logo.png" alt="Stanford"><a href="#">Undergraduate Admission</a></div>
    <nav class="site-nav">${links(["Plan", "Afford", "Engage", "Apply"])}</nav>
  </header>`,

  footer: `
  <footer>
    <div class="local">
      <div><h3>Engage with Us</h3><p class="social"><img src="assets/instagram.png" alt="Instagram"><img src="assets/twitter.png" alt="Twitter"><img src="assets/youtube.png" alt="YouTube"></p></div>
      <div><h3>Programs</h3><a href="#">Admission Forums, Student Programs, and Special Events</a></div>
      <div><h3>Publications</h3><a href="#">Stanford Preview</a><a href="#">Stanford Viewbook</a></div>
      <div class="buttons">${links(["Join the Mailing List", "Contact Us", "University Policies"])}</div>
      <p class="clery">Stanford complies with the Jeanne Clery Act and publishes crime statistics for the most recent three-year period. <a href="#">View the full report</a>.</p>
    </div>
    <div class="global">
      <img src="assets/logo-footer.png" alt="Stanford University">
      <div><p class="main-links">${links(["Stanford Home", "Maps &amp; Directions", "Search Stanford", "Emergency Info"])}</p>
      <p>${links(["Terms of Use", "Privacy", "Copyright", "Trademarks", "Non-Discrimination", "Accessibility"])}</p>
      <p>&copy; Stanford University. Stanford, California 94305.</p></div>
    </div>
  </footer>`,
};
