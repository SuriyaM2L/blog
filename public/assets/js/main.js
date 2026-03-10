(function () {
  const config = window.SITE_CONFIG || {};
  const setText = (selector, value) => document.querySelectorAll(selector).forEach((el) => { el.textContent = value; });
  const setHref = (selector, value) => document.querySelectorAll(selector).forEach((el) => { el.setAttribute("href", value); });
  const safe = (v, fallback = "") => (v == null ? fallback : v);
  setText("[data-site-name]", safe(config.siteName, "Website Name"));
  setText("[data-site-tagline]", safe(config.siteTagline, ""));
  setText("[data-email]", safe(config.contactEmail, ""));
  setText("[data-phone]", safe(config.contactPhone, ""));
  setText("[data-whatsapp]", safe(config.whatsapp, ""));
  setText("[data-address-line1]", safe(config.addressLine1, ""));
  setText("[data-address-line2]", safe(config.addressLine2, ""));
  setText("[data-author]", safe(config.authorName, "Editorial Team"));
  setText("[data-year]", new Date().getFullYear());
  setHref("[data-email-link]", `mailto:${safe(config.contactEmail, "")}`);
  setHref("[data-phone-link]", `tel:${safe(config.contactPhone, "").replace(/\s+/g, "")}`);
  setHref("[data-whatsapp-link]", `https://wa.me/${safe(config.whatsapp, "").replace(/[^\d]/g, "")}`);
  setHref("[data-facebook-link]", safe(config.facebook, "#"));
  setHref("[data-instagram-link]", safe(config.instagram, "#"));
  setHref("[data-x-link]", safe(config.x, "#"));
  setHref("[data-linkedin-link]", safe(config.linkedin, "#"));
  document.querySelectorAll("[data-domain]").forEach((el) => { el.textContent = safe(config.domain, "https://your-domain.com").replace(/^https?:\/\//, ""); });
  const canonical = document.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute("href", window.location.href);
  const ogUrl = document.querySelector('meta[property="og:url"]');
  if (ogUrl) ogUrl.setAttribute("content", window.location.href);
  const themeToggleButtons = document.querySelectorAll("[data-theme-toggle]");
  const root = document.documentElement;
  const storedTheme = localStorage.getItem("cpg-theme");
  if (storedTheme) root.setAttribute("data-theme", storedTheme);
  themeToggleButtons.forEach((btn) => btn.addEventListener("click", function () {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    localStorage.setItem("cpg-theme", next);
  }));
  const menuToggle = document.querySelector("[data-menu-toggle]");
  const mobileNav = document.querySelector("[data-mobile-nav]");
  if (menuToggle && mobileNav) menuToggle.addEventListener("click", function () { mobileNav.classList.toggle("open"); });
  const articleSearch = document.querySelector("[data-article-search]");
  if (articleSearch) articleSearch.addEventListener("input", function (e) {
    const q = e.target.value.trim().toLowerCase();
    document.querySelectorAll("[data-article-card]").forEach((card) => { card.style.display = card.textContent.toLowerCase().includes(q) ? "" : "none"; });
  });
  document.querySelectorAll("[data-contact-form]").forEach((form) => form.addEventListener("submit", function (e) {
    e.preventDefault();
    const msg = form.querySelector("[data-form-message]");
    if (msg) msg.textContent = "This demo form is ready for your backend or form service. Edit the contact details and connect the form action later.";
  }));
  const newsletter = document.querySelector("[data-newsletter-form]");
  if (newsletter) newsletter.addEventListener("submit", function (e) {
    e.preventDefault();
    const out = document.querySelector("[data-newsletter-message]");
    if (out) out.textContent = "Newsletter UI is ready. Connect your service later.";
  });
})();
