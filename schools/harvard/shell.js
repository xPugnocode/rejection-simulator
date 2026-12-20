const shell = {
  header: `
  <header class="site-header"><img src="assets/logo.svg" alt="Harvard College"><nav>${links(["About", "Admissions", "Financial Aid", "Academics", "Life at Harvard"])}</nav></header>`,

  footer: `
  <footer class="site-footer">
    <div class="upper">
      <p>Copyright &copy; ${new Date().getFullYear()} The President &amp; Fellows of Harvard College</p>
      <nav>${links(["Privacy", "Copyright Disclosure", "Accessibility"])}</nav>
      <div class="social">${social(["twitter", "facebookSquare", "instagram", "youtube"])}<b>YouTube</b></div>
    </div>
    <div class="lower"><img src="assets/logo-white.svg" alt="Harvard College"><p>If you are located in the European Union, Iceland, Liechtenstein or Norway (the &ldquo;European Economic Area&rdquo;), please read the <a href="#">Additional EEA Privacy Disclosures</a> about ways that certain Harvard University Schools, Centers, units and controlled entities, including this one, may collect, use, and share information about you.</p></div>
  </footer>`,
};
