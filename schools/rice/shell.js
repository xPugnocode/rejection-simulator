const shell = {
  header: `
  <header>
    <div class="site-header"><img src="assets/shield.png" alt=""><a class="office" href="#"><span>Rice University</span>Office of Admission</a><span class="menu">Menu<b><i></i><i></i><i></i></b></span></div>
    <div class="photo"></div>
  </header>`,

  footer: `
  <footer>
    <div class="site-footer">
      <div class="social">${social(["facebookSquare", "youtube", "x", "instagram"])}</div>
      <div class="contact"><p><b>Call</b>713-348-7423</p><p><b>Email</b>admission@rice.edu</p><p><b>Hours</b>M-F 8:30 a.m. to 5 p.m. CT</p></div>
    </div>
    <div class="base">
      <img src="assets/wordmark.svg" alt="Rice University">
      <a class="rice" href="#">Rice University</a>
      <p>6100 Main St., Houston, TX 77005-1827 <i>|</i> Mailing Address: P.O. Box 1892, Houston, TX 77251-1892 <i>|</i> 713-348-0000 <i>|</i> <a href="#"><b>Privacy Policy</b></a> <i>|</i> <a href="#">Web Accessibility</a> <i>|</i> <a href="#">Campus Carry</a></p>
    </div>
  </footer>`,
};
