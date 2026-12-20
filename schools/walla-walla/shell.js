const shell = {
  header: `
  <header class="site-header">
    <img src="assets/logo.svg" alt="Walla Walla Community College">
    <div class="top"><nav>${links(["Login", "News", "Maps &amp; Directions", "Calendar"])}</nav><nav class="actions">${links(["Apply Now", "Request Info", "Visit", "Give"])}</nav></div>
    <nav class="main">${links(["Academics", "Paying for College", "Admissions", "Student Life", "About WWCC"])}<a class="for-you" href="#">For You</a></nav>
  </header>`,

  footer: `
  <footer>
    <div class="strip">${links(["Apply Now", "Request Info", "Visit"])}</div>
    <div class="site-footer">
      <img src="assets/logo.svg" alt="Walla Walla Community College">
      <p><b>Walla Walla Campus</b><i>500 Tausick Way<br>Walla Walla, WA 99362</i><br>509.522.2500<br>1.877.992.9922</p>
      <p><b>Clarkston Campus</b><i>1470 Bridge Street<br>Clarkston, WA 99403</i><br>509.758.3339</p>
      <nav>${links(["Contact", "Directory", "Employment", "Policies, Procedures, and Consumer Information", "Make A Report"])}</nav>
      <div class="join">Join the Conversation<div>${social(["facebook", "youtube", "instagram", "linkedin", "tiktok"])}</div></div>
      <div class="legal">${links(["Accessibility Statement", "Privacy and Non-Discrimination", "Title IX"])}<span>&copy; ${new Date().getFullYear()} Walla Walla Community College</span></div>
    </div>
  </footer>`,
};
