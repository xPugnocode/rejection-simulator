const shell = {
  header: `
  <header class="site-header">
    <div class="top"><a href="#">jhu.edu</a><a class="tours" href="#">Tours &amp; Events</a><a class="join" href="#">Connect</a></div>
    <div class="bar"><img src="assets/logo.svg" alt="Johns Hopkins University"><a class="office" href="#">Undergraduate Admissions</a>
      <nav>${links(["How to Apply", "Tuition &amp; Aid", "Academics", "Life at Hopkins"])}</nav></div>
  </header>`,

  footer: `
  <footer class="site-footer">
    <div class="brand"><img src="assets/logo-white.svg" alt="Johns Hopkins University"><h4>Undergraduate Admissions</h4><div class="social">${social(["instagram", "youtube", "facebook"])}</div></div>
    <div class="address">
      <h5>Mail only correspondence</h5><p>Office of Undergraduate Admissions<br>Johns Hopkins University<br>3400 N. Charles St., Mason Hall<br>Baltimore, MD 21218-2683 USA</p>
      <h5>GPS address - do not use for mail</h5><p>3101 Wyman Park Drive<br>Baltimore, MD 21218</p>
    </div>
    <div class="more">
      <div class="buttons"><a href="#">Contact Us</a><a class="green" href="#">Sign up for our mailing list</a></div>
      <div class="small">${links(["Our Story", "Clery Notice of Availability", "Alumni Volunteers", "Report Issue", "Administrative Offices", "Emergency Info"])}</div>
      <p>&copy; 2014&ndash;${new Date().getFullYear()} Johns Hopkins University. All rights reserved. <a href="#">Policies</a></p>
    </div>
  </footer>`,
};
