const shell = {
  header: `
  <header class="site-header"><img src="assets/logo.png" alt="UVA Office of Undergraduate Admission"></header>`,

  footer: `
  <footer class="site-footer">
    <img src="assets/logo-footer.png" alt="University of Virginia">
    <p><b>Office of Undergraduate Admission</b><br>190 McCormick Road (<a href="#" class="map">map</a>)<br>P.O. Box 400160<br>Charlottesville, VA 22904<br><span>(434) 982-5300</span><br>undergradadmission@virginia.edu</p>
    <div class="social">${social(["instagram", "youtube"])}<a href="#" aria-label="Blog"><svg class="icon" viewBox="0 0 24 24"><path d="M3 2h5v7.2A7.3 7.3 0 1 1 3 16zm7.3 11.4a2.6 2.6 0 1 0 0 5.2 2.6 2.6 0 0 0 0-5.2zM12 1a11 11 0 0 1 11 11h-3a8 8 0 0 0-8-8zm0 4.5a6.5 6.5 0 0 1 6.5 6.5h-2.8A3.7 3.7 0 0 0 12 8.3z"/></svg></a></div>
    <small>${new Date().getFullYear()} By the Rector and Visitors of the University of Virginia</small>
  </footer>`,
};
