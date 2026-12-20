const shell = {
  header: `
  <header class="site-header">
    <div class="top"><img src="assets/wordmark.svg" alt="Northwestern"></div>
    <div class="bar">
      <div class="audiences">${links(["For Families", "For Counselors", "Publications", "Social Media", "Contact Us"])}</div>
      <a class="office" href="#">Undergraduate Admissions</a>
      <div class="search">Search this site<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></svg></div>
    </div>
    <nav>${links(["Academics", "Student Life", "Student Success", "Cost and Aid", "Visit and Engage", "Apply", "FAQs"])}</nav>
  </header>`,

  footer: `
  <footer class="site-footer">
    <div class="inner">
      <img src="assets/wordmark-footer.svg" alt="Northwestern University">
      <h2>Office of Undergraduate Admission</h2>
      <div class="columns">
        <div class="contact">
          <svg viewBox="0 0 22 31"><path d="M10.9 0C4.9 0 0 5.5 0 10.9 0 20.1 10.9 31 10.9 31S21.8 20.1 21.8 10.9A11.2 11.2 0 0 0 10.9 0zm0 6.1a4.8 4.8 0 1 1 0 9.6 4.8 4.8 0 0 1 0-9.6z"/></svg><p>Rebecca Crown Center, North Tower, Ground Floor<br>633 Clark Street, Suite G547<br>Evanston, IL 60208</p>
          <svg viewBox="0 0 10 18"><path d="M8 0H1.5C.7 0 0 .7 0 1.5v15c0 .8.7 1.5 1.5 1.5H8c.8 0 1.5-.7 1.5-1.5v-15C9.5.700 8.8 0 8 0zm.9 14.8H.6V3h8.3z"/></svg><p>(847) 491-7271</p>
          <svg viewBox="0 0 32 32"><path d="M1.3 12.5A2 2 0 0 0 .8 16l6.5 4.7L30.4 2.6 10 22.7l8.9 6.5c1.3 1 3 .5 3.4-1.1l9.5-26c.2-.7-.3-1.2-1-1zM5.8 22.2l1.4 7.2c.2 1 1.4 1.5 2.4 1l4-2.7z"/></svg><p><a href="#">ug-admission@northwestern.edu</a></p>
        </div>
        <div class="connect"><h3>Connect</h3><div class="social">${social(["youtube", "instagram", "tiktok", "facebook"])}</div><a class="request" href="#">Request Information &rarr;</a></div>
        <div class="resources"><h3>Northwestern Resources</h3>${links(["Building Access", "Campus Emergency Information", "Careers", "Contact Northwestern University", "University Policies"])}</div>
      </div>
    </div>
    <div class="base"><div class="inner">&copy; ${new Date().getFullYear()} Northwestern University ${links(["Accessibility", "Disclaimer", "Privacy Statement", "Report a Concern"])}</div></div>
  </footer>`,
};
