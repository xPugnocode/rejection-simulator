const shell = {
  header: `
  <header class="site-header">
    <img class="seal" src="assets/seal.svg" alt="Cornell University">
    <a class="office" href="#"><em>Cornell University Office of</em>Undergraduate Admissions</a>
    <nav><a class="portal" href="#">Applicant Portal</a>${links(["Policies", "Request Information", "FAQs", "Contact Us"])}</nav>
    <span class="burger"><i></i><i></i><i></i></span>
  </header>`,

  footer: `
  <footer>
    <section class="resources">
      <h2>Top Enrollment Resources</h2>
      <div>${links(["Admissions", "Financial Aid", "Registrar"])}</div>
      <p>Still need help? Look at the <a href="#">Frequently Asked Questions</a>, or <a href="#">contact us</a>.</p>
    </section>
    <div class="site-footer">
      <div class="about">
        <a class="office" href="#"><em>Cornell Office of</em>Undergraduate Admissions</a>
        <p>410 Thurston Avenue Ithaca, NY 14850 | <a href="#">+1(607)255-5241</a> | <a href="#">engage@admissions.cornell.edu</a></p>
        <h3>Office Hours:</h3>
        <p>Monday, Tuesday, Thursday, and Friday; 8:00 AM–4:30 PM EST</p>
      </div>
      <div class="connect"><h3>Connect</h3>${social(["instagram", "youtube"])}</div>
      <div class="enrollment"><h3>Enrollment</h3>${links(["Admissions", "Financial Aid", "Registrar", "Student Employment"])}</div>
      <div class="legal">${links(["Annual Fire Safety Report", "Annual Security Report", "Equal Education &amp; Employment", "Land Acknowledgment", "Privacy", "Web Accessibility Assistance"])}</div>
    </div>
  </footer>`,
};
