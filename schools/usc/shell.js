const shell = {
  header: `
  <header class="site-header"><img src="assets/logo.svg" alt="USC"><a href="#">Undergraduate Admission</a></header>`,

  footer: `
  <footer class="site-footer">
    <img src="assets/logo-footer.svg" alt="University of Southern California">
    <p class="campus"><a href="#">University Park Campus (Map)</a><b>213-740-2311</b><a href="#">Tommy Cam</a><a href="#">Hecuba Cam</a></p>
    <div class="row-links">
      <div class="social">${social(["facebookSquare", "instagram", "x", "youtube"])}</div>
      <p class="copyright">Copyright &copy; ${new Date().getFullYear()} University of Southern California</p>
      <p>${links(["Privacy", "Our Commitment to Affordability", "Notice of Non-Discrimination", "Digital Accessibility", "Smoke-Free Policy"])}</p>
    </div>
    <p><a href="#">Annual Security &amp; Fire Safety Prospective Student Notification ${new Date().getFullYear()}</a>:</p>
    <p>The University of Southern California’s Annual Security and Fire Safety Reports (ASR) for the past three years are available online at: <a href="#">https://dps.usc.edu/alerts/annual-report/</a>.</p>
    <p>The Annual Security and Fire Safety Report includes Clery Act crime and fire statistics for the preceding three years for locations owned and or controlled by USC, the required policy disclosure statements and other important safety related information.</p>
  </footer>`,
};
