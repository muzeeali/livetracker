(function () {
    const headerHTML = `<header class="site-header">
        <div class="container header-inner">
            <a href="index.html" class="brand-logo">
                <img src="images/logo.png" alt="Live Tracker Logo" class="brand-svg" width="32" height="32">
                <span>Live <span class="brand-accent">Tracker</span></span>
            </a>
            <button class="nav-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false">
                <span></span>
                <span></span>
                <span></span>
            </button>
            <nav class="main-nav" aria-label="Primary Navigation">
                <ul class="nav-list">
                    <li class="nav-item"><a href="index.html">Home</a></li>
                    <li class="nav-item"><a href="sim-owner-details.html">Sim Owner Details</a></li>
                    <li class="nav-item"><a href="live-sim-tracker-app.html">Live Sim Tracker App</a></li>
                    <li class="nav-item has-dropdown">
                        <a href="pakistani-mobile-networks.html">Pak Mobile Networks</a>
                        <ul class="dropdown-menu">
                            <li><a href="zong-sim-owner-details.html">Zong Sim Owner Details</a></li>
                            <li><a href="jazz-sim-owner-details.html">Jazz Sim Owner Details</a></li>
                            <li><a href="ufone-sim-owner-details.html">Ufone SIM Owner Details 2026</a></li>
                            <li><a href="telenor-sim-owner-details.html">Telenor SIM Owner Details</a></li>
                        </ul>
                    </li>
                    <li class="nav-item"><a href="blogs.html">Updates</a></li>
                    <li class="nav-item has-dropdown">
                        <a href="#">Legal Pages</a>
                        <ul class="dropdown-menu">
                            <li><a href="about-us.html">About Us</a></li>
                            <li><a href="contact-us.html">Contact Us</a></li>
                            <li><a href="privacy-policy.html">Privacy Policy</a></li>
                            <li><a href="terms-and-conditions.html">Terms and Conditions</a></li>
                            <li><a href="disclaimer.html">Disclaimer</a></li>
                        </ul>
                    </li>
                </ul>
            </nav>
        </div>
    </header>`;

    const footerHTML = `<footer class="site-footer">
        <div class="container footer-grid">
            <div class="footer-col">
                <img src="images/logo.png" alt="Live Tracker Logo" class="footer-logo">
          <h3>Live Tracker</h3>
                <p>Independent Pakistani SIM owner details, CNIC verification guides, and mobile network resources for 2026.</p>
          <p>Email: <a href="mailto:info@zee-tech.com.pk">info@zee-tech.com.pk</a></p>
                <p>Official portals: <a href="https://www.pta.gov.pk" target="_blank" rel="noopener noreferrer">PTA</a> | <a href="https://www.nadra.gov.pk" target="_blank" rel="noopener noreferrer">NADRA</a></p>
            </div>
            <div class="footer-col">
                <h3>Quick Links</h3>
                <ul>
                    <li><a href="index.html">Home</a></li>
                    <li><a href="live-tracker-pakistan.html">SIM Check Guide</a></li>
                    <li><a href="live-tracker-for-mobile-and-sim.html">Mobile &amp; SIM Guide</a></li>
                    <li><a href="real-time-gps-location.html">GPS Tracking</a></li>
                    <li><a href="about-us.html">About Us</a></li>
                    <li><a href="contact-us.html">Contact Us</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h3>Networks</h3>
                <ul>
                    <li><a href="jazz-sim-owner-details.html">Jazz SIM Owner Details</a></li>
                    <li><a href="zong-sim-owner-details.html">Zong SIM Owner Details</a></li>
                    <li><a href="telenor-sim-owner-details.html">Telenor SIM Owner Details</a></li>
                    <li><a href="ufone-sim-owner-details.html">Ufone SIM Owner Details</a></li>
                </ul>
            </div>
            <div class="footer-col">
                <h3>Legal</h3>
                <ul>
                    <li><a href="privacy-policy.html">Privacy Policy</a></li>
                    <li><a href="terms-and-conditions.html">Terms &amp; Conditions</a></li>
                    <li><a href="disclaimer.html">Disclaimer</a></li>
                </ul>
            </div>
        </div>
        <div class="container footer-bottom">
            <p>&copy; 2026 Live Tracker. All rights reserved. Informational &amp; educational SIM verification resource.</p>
        </div>
    </footer>`;

    const headerEl = document.getElementById('site-header');
    if (headerEl) {
        headerEl.outerHTML = headerHTML;
    }

    const footerEl = document.getElementById('site-footer');
    if (footerEl) {
        footerEl.outerHTML = footerHTML;
    }
})();
