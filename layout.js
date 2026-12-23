/* =====================================================
   ACFPTO 2027
   SHARED WEBSITE LAYOUT
   THEME B — REFINED GOLD

   Header
   Navigation
   Academic Page Banner
   Mobile Menu
   Host Organizations
   Footer
   Participant Portal Notices
===================================================== */

(() => {

  "use strict";

  /* ===================================================
     01. WEBSITE CONFIGURATION
  =================================================== */

  const scriptURL =
    document.currentScript?.src ||
    window.location.href;

  const BASE_URL = new URL("./", scriptURL);

  const THEME_VERSION = "20261223-academic-1";

  const getConfig = () =>
    window.ACFPTO_CONFIG || {};

  const getPage = key =>
    getConfig().pages?.[key];


  function siteURL(path = "") {

    return new URL(path, BASE_URL).href;

  }


  function safeURL(value) {

    if (!value) return null;

    try {

      const url = new URL(value, BASE_URL);

      if (
        url.protocol !== "https:" &&
        url.protocol !== "http:"
      ) {
        return null;
      }

      return url.href;

    } catch {

      return null;

    }

  }


  function escapeHTML(value) {

    return String(value ?? "").replace(
      /[&<>"']/g,
      character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      })[character]
    );

  }


  /* ===================================================
     02. SHARED STYLESHEETS
  =================================================== */

  function findStylesheet(path) {

    const target = new URL(path, BASE_URL);

    return Array.from(
      document.querySelectorAll(
        'link[rel="stylesheet"]'
      )
    ).find(link => {

      const current = new URL(link.href);

      return (
        current.origin === target.origin &&
        current.pathname === target.pathname
      );

    });

  }


  function loadSharedStyles() {

    let baseStyle = findStylesheet("style.css");

    let themeStyle = findStylesheet("theme.css");

    const themeURL = siteURL(
      "theme.css?v=" + THEME_VERSION
    );


    if (!baseStyle) {

      baseStyle = document.createElement("link");

      baseStyle.rel = "stylesheet";

      baseStyle.href = siteURL("style.css");

      document.head.insertBefore(
        baseStyle,
        themeStyle || null
      );

    }


    if (!themeStyle) {

      themeStyle = document.createElement("link");

      themeStyle.rel = "stylesheet";

      themeStyle.href = themeURL;

      document.head.appendChild(themeStyle);

    } else if (themeStyle.href !== themeURL) {

      themeStyle.href = themeURL;

    }

    return themeStyle;

  }


  const sharedThemeStyle = loadSharedStyles();


  /* ===================================================
     03. SHARED ICONS
  =================================================== */

  const ICONS = {

    logo: `
      <svg viewBox="0 0 60 40"
           fill="none"
           stroke="currentColor"
           stroke-width="5"
           aria-hidden="true">

        <path d="M3 37Q12 4 29 4H57
                 M13 37Q20 14 31 14H57
                 M24 37Q28 24 34 24H57"/>

        <circle cx="50"
                cy="35"
                r="4"
                fill="#e83a40"
                stroke="none"/>

      </svg>
    `,

    user: `
      <svg viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="1.7"
           aria-hidden="true">

        <circle cx="12" cy="7" r="4"/>

        <path d="M4 22v-3a8 8 0 0 1 16 0v3"/>

      </svg>
    `,

    menuOpen: `
      <svg class="menu-open-icon"
           viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="1.8"
           aria-hidden="true">

        <path d="M3 6h18M3 12h18M3 18h18"/>

      </svg>
    `,

    menuClose: `
      <svg class="menu-close-icon"
           viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="1.8"
           aria-hidden="true">

        <path d="M5 5L19 19M19 5L5 19"/>

      </svg>
    `,

    arrow: `
      <svg class="arrow-icon"
           viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="1.8"
           stroke-linecap="round"
           stroke-linejoin="round"
           aria-hidden="true">

        <path d="M6 18L18 6M7 6h11v11"/>

      </svg>
    `,

    mail: `
      <svg width="18"
           height="18"
           viewBox="0 0 24 24"
           fill="none"
           stroke="currentColor"
           stroke-width="1.7"
           stroke-linecap="round"
           stroke-linejoin="round"
           aria-hidden="true">

        <rect x="3"
              y="5"
              width="18"
              height="14"
              rx="1"/>

        <path d="M3 6l9 7 9-7"/>

      </svg>
    `

  };


  /* ===================================================
     04. NAVIGATION STRUCTURE
  =================================================== */

  const NAVIGATION = [

    {
      label: "Home",
      href: "index.html",
      page: "home"
    },

    {
      label: "About",

      children: [

        {
          label: "About the Conference",
          href: "about.html",
          page: "about"
        },

        {
          label: "Organizing Committee",
          href: "committee.html",
          page: "committee"
        }

      ]
    },

    {
      label: "Programme",

      children: [

        {
          label: "Conference Programme",
          href: "programme.html",
          page: "programme"
        },

        {
          label: "Conference Speakers",
          href: "speakers.html",
          page: "speakers"
        }

      ]
    },

    {
      label: "Call for Abstracts",

      children: [

        {
          label: "Call for Abstracts",
          href: "submission.html",
          page: "submission"
        },

        {
          label: "Important Dates",
          href: "submission.html#dates",
          page: "submission"
        },

        {
          label: "Conference Topics",
          href: "submission.html#conference-topics",
          page: "submission"
        },

        {
          label: "Submission Guidelines",
          href: "submission.html#guidelines",
          page: "guidelines"
        },

        {
          label: "Submit Abstract",
          href: "portal/abstracts.html",
          page: "submit"
        }

      ]
    },

    {
      label: "Registration",

      children: [

        {
          label: "Registration & Fees",
          href: "registration.html#fees",
          page: "fees"
        },

        {
          label: "Registration Guidelines",
          href: "registration.html#how-to-register",
          page: "registration"
        },

        {
          label: "Register Now",
          href: "portal/register.html",
          page: "createAccount"
        }

      ]
    },

    {
      label: "Venue & Travel",

      children: [

        {
          label: "Conference Venue",
          href: "venue.html",
          page: "venue"
        },

        {
          label: "Accommodation",
          href: "venue.html#accommodation",
          page: "accommodation"
        },

        {
          label: "Transportation",
          href: "venue.html#transportation",
          page: "transportation"
        }

      ]
    },

    {
      label: "Contact",
      href: "contact.html",
      page: "contact"
    }

  ];


  /* ===================================================
     05. RENDER NAVIGATION LINKS
  =================================================== */

  function renderNavigationLink(item) {

    const href = safeURL(item.href) || "#";

    const pageAttribute = item.page
      ? `data-page="${escapeHTML(item.page)}"`
      : "";

    return `
      <a href="${escapeHTML(href)}"
         ${pageAttribute}>

        ${escapeHTML(item.label)}

      </a>
    `;

  }


  function renderNavigation() {

    return NAVIGATION.map(item => {

      if (!item.children) {

        return renderNavigationLink(item);

      }

      return `
        <details class="nav-dropdown">

          <summary>

            ${escapeHTML(item.label)}

            <span class="nav-chevron"
                  aria-hidden="true"></span>

          </summary>

          <div class="dropdown-menu">

            ${item.children
              .map(renderNavigationLink)
              .join("")}

          </div>

        </details>
      `;

    }).join("");

  }


  /* ===================================================
     06. RENDER WEBSITE HEADER
  =================================================== */

  function renderHeader() {

    const header =
      document.getElementById("siteHeader");

    if (!header) return;

    const config = getConfig();

    const conference = config.conference || {};

    const host = config.host || {};


    const acronym = escapeHTML(
      conference.acronym || "ACFPTO"
    );

    const year = escapeHTML(
      conference.year || 2027
    );

    const department = escapeHTML(
      host.department ||
      "Department of Mathematics and Statistics"
    );

    const university = escapeHTML(
      host.university ||
      "Thammasat University"
    );


    header.innerHTML = `

      <header class="site-header">

        <div class="header-top">

          <div class="container header-inner">

            <a class="brand"
               href="${siteURL("index.html")}"
               data-page="home"
               aria-label="${acronym} ${year} Home">

              <span>

                ${acronym}

                <span class="brand-year">
                  ${year}
                </span>

              </span>

            </a>


            <div class="host">

              ${department}<br>

              <span>${university}</span>

            </div>


            <div class="account-actions">

              <a class="account-button"
                 href="${siteURL("portal/login.html")}"
                 data-page="login">

                Sign in

              </a>

              <a class="account-button register"
                 href="${siteURL("portal/register.html")}"
                 data-page="createAccount">

                Register

              </a>

            </div>


            <button class="menu-toggle"
                    id="menuToggle"
                    type="button"
                    aria-label="Open navigation"
                    aria-expanded="false"
                    aria-controls="navigation">

              ${ICONS.menuOpen}

              ${ICONS.menuClose}

            </button>

          </div>

        </div>


        <div class="navigation-bar">

          <nav class="container navigation"
               id="navigation"
               aria-label="Main navigation">

            ${renderNavigation()}

          </nav>

        </div>

      </header>


      <div class="menu-backdrop"
           id="menuBackdrop"
           aria-hidden="true"></div>

    `;

  }


  /* ===================================================
     07. ACADEMIC PAGE BANNER

     Desktop:
     Academic Logo | Page Title

     Mobile:
     Academic Logo
     ------------------
     Page Title
  =================================================== */

  const ACADEMIC_BANNER_SELECTORS = [

    "main .about-banner",

    "main .committee-banner",

    "main .submission-banner",

    "main .programme-banner",

    "main .sp-banner",

    "main .reg-banner",

    "main .v-banner",

    "main .ct-banner"

  ];


  function isAcademicThemeReady() {

    try {

      const rules = Array.from(
        sharedThemeStyle.sheet?.cssRules || []
      );

      return rules.some(rule =>
        rule.selectorText === ".acfpto-banner-lockup"
      );

    } catch {

      return false;

    }

  }


  function renderAcademicBanner() {

    const config = getConfig();

    const conference = config.conference || {};

    const features = config.features || {};


    /* Never modify the Home page */

    if (
      document.body.dataset.page === "home" ||
      document.querySelector(".home-page")
    ) {

      return;

    }


    if (features.showAcademicLogo === false) {

      return;

    }


    const logoURL = safeURL(
      conference.academicLogo
    );

    if (!logoURL) return;


    const banner = document.querySelector(
      ACADEMIC_BANNER_SELECTORS.join(",")
    );

    if (!banner) return;


    if (
      banner.classList.contains(
        "acfpto-page-banner--academic"
      )
    ) {

      return;

    }


    const heading = banner.querySelector("h1");

    if (!heading) return;


    const container = heading.parentElement;

    if (!container) return;


    const originalMeta = Array.from(
      container.children
    ).find(element =>
      element.matches('[class$="-banner-meta"]')
    );


    const legacyElements = Array.from(
      container.children
    ).filter(element =>
      element.matches(
        '[class$="-eyebrow"], [class$="-accent"]'
      )
    );


    /* Build the academic logo */

    const image = document.createElement("img");

    image.className = "acfpto-banner-logo";

    image.alt =
      conference.fullName ||
      "ACFPTO 2027 Academic Logo";

    image.decoding = "async";

    image.loading = "eager";

    image.width = 2172;

    image.height = 724;


    let applied = false;


    /* Apply the new layout only once
       both the image and CSS are ready */

    function applyAcademicBanner() {

      if (applied) return;

      if (!isAcademicThemeReady()) return;

      if (!image.complete || image.naturalWidth === 0) {

        return;

      }


      if (!banner.contains(heading)) {

        return;

      }

      applied = true;


      /* Logo and title wrapper */

      const lockup = document.createElement("div");

      lockup.className = "acfpto-banner-lockup";


      /* Left: Academic Logo */

      const brand = document.createElement("div");

      brand.className = "acfpto-banner-brand";

      brand.appendChild(image);


      /* Right: Title and conference date */

      const copy = document.createElement("div");

      copy.className = "acfpto-banner-copy";


      lockup.append(brand, copy);


      /* Preserve the original h1 element */

      heading.before(lockup);

      copy.appendChild(heading);


      /* Preserve original metadata and its ID */

      if (originalMeta) {

        originalMeta.classList.add(
          "acfpto-banner-meta"
        );

        copy.appendChild(originalMeta);

      } else {

        const meta = document.createElement("p");

        meta.className = "acfpto-banner-meta";

        const date =
          conference.dateLabel ||
          "26–28 March 2027";

        const city =
          conference.city || "Ayutthaya";

        const country =
          conference.country || "Thailand";

        meta.textContent =
          `${date} · ${city}, ${country}`;

        copy.appendChild(meta);

      }


      /* Hide duplicate conference text
         and old decorative accent */

      legacyElements.forEach(element => {

        element.classList.add(
          "acfpto-banner-legacy"
        );

        element.hidden = true;

      });


      /* Activate new academic banner */

      banner.classList.add(
        "acfpto-page-banner--academic"
      );

    }


    /* If the image fails, leave the original
       page banner unchanged */

    image.addEventListener(
      "error",
      () => {

        console.warn(
          "ACFPTO Academic Logo could not be loaded."
        );

      },
      { once: true }
    );


    image.addEventListener(
      "load",
      applyAcademicBanner,
      { once: true }
    );


    sharedThemeStyle.addEventListener(
      "load",
      applyAcademicBanner,
      { once: true }
    );


    image.src = logoURL;


    /* Handle cached image and CSS */

    applyAcademicBanner();

  }


  /* ===================================================
     08. CURRENT PAGE / ACTIVE NAVIGATION
  =================================================== */

  function normalizePath(path) {

    return path.replace(
      /\/index\.html$/,
      "/"
    );

  }


  function isSamePage(href, checkHash = false) {

    if (!href || href === "#") {

      return false;

    }

    try {

      const target = new URL(href, BASE_URL);

      const current = new URL(
        window.location.href
      );

      if (target.origin !== current.origin) {

        return false;

      }

      const samePath =
        normalizePath(target.pathname) ===
        normalizePath(current.pathname);

      if (!samePath) return false;

      if (checkHash) {

        return target.hash === current.hash;

      }

      return true;

    } catch {

      return false;

    }

  }


  function updateActiveNavigation() {

    const navigation =
      document.getElementById("navigation");

    if (!navigation) return;


    navigation.querySelectorAll("a")
      .forEach(link => {

        const active = isSamePage(
          link.getAttribute("href"),
          true
        );

        link.classList.toggle(
          "active",
          active
        );

        if (active) {

          link.setAttribute(
            "aria-current",
            "page"
          );

        } else {

          link.removeAttribute(
            "aria-current"
          );

        }

      });


    navigation.querySelectorAll(".nav-dropdown")
      .forEach(dropdown => {

        const summary =
          dropdown.querySelector("summary");

        if (!summary) return;


        const active = Array.from(
          dropdown.querySelectorAll("a")
        ).some(link =>

          isSamePage(
            link.getAttribute("href")
          )

        );


        summary.classList.toggle(
          "active",
          active
        );

        summary.style.fontWeight =
          active ? "700" : "";

      });

  }


  /* ===================================================
     09. HOST ORGANIZATIONS
  =================================================== */

  function renderHostOrganizations(footer) {

    const config = getConfig();

    if (
      config.features?.showHostLogos === false
    ) {

      return;

    }


    const host = config.host || {};

    const organizations = [

      {

        name:
          host.university ||
          "Thammasat University",

        logo: host.universityLogo,

        website: host.universityWebsite

      },

      {

        name:
          host.department ||
          "Department of Mathematics and Statistics",

        logo: host.departmentLogo,

        website: host.departmentWebsite

      }

    ].filter(item => safeURL(item.logo));


    if (!organizations.length) return;


    const section =
      document.createElement("section");

    section.className =
      "host-organizations";

    section.setAttribute(
      "aria-label",
      "Host organizations"
    );


    const container =
      document.createElement("div");

    container.className = "container";


    const title =
      document.createElement("h2");

    title.textContent = "Hosted by";


    const list =
      document.createElement("div");

    list.className = "host-logo-list";


    container.append(title, list);

    section.appendChild(container);

    footer.prepend(section);


    organizations.forEach(item => {

      const image =
        document.createElement("img");

      image.alt = item.name;

      image.loading = "lazy";

      image.decoding = "async";


      const website = safeURL(item.website);

      let logoElement = image;


      if (website) {

        const link =
          document.createElement("a");

        link.href = website;

        link.target = "_blank";

        link.rel = "noopener noreferrer";

        link.setAttribute(
          "aria-label",
          item.name
        );

        link.appendChild(image);

        logoElement = link;

      }


      image.addEventListener("error", () => {

        logoElement.remove();

        if (list.children.length === 0) {

          section.remove();

        }

      });


      list.appendChild(logoElement);

      image.src = safeURL(item.logo);

    });

  }


  /* ===================================================
     10. RENDER WEBSITE FOOTER
  =================================================== */

  function renderFooter() {

    const footer =
      document.getElementById("siteFooter");

    if (!footer) return;


    const config = getConfig();

    const conference = config.conference || {};

    const host = config.host || {};

    const contact = config.contact || {};


    const acronym = escapeHTML(
      conference.acronym || "ACFPTO"
    );

    const year = escapeHTML(
      conference.year || 2027
    );

    const department = escapeHTML(
      host.department ||
      "Department of Mathematics and Statistics"
    );

    const faculty = escapeHTML(
      host.faculty ||
      "Faculty of Science and Technology"
    );

    const university = escapeHTML(
      host.university ||
      "Thammasat University"
    );


    const configuredEmail = String(
      contact.email || ""
    ).trim();

    const email =
      /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/
        .test(configuredEmail)
        ? configuredEmail
        : "acfpto2027@gmail.com";


    footer.innerHTML = `

      <footer class="site-footer">

        <div class="container footer-inner">

          <div>

            <div class="footer-brand">

              ${acronym}

              <span class="brand-year">
                ${year}
              </span>

            </div>


            <div class="footer-host">

              ${department}<br>

              ${faculty}<br>

              ${university}

            </div>

          </div>


          <div class="footer-right">

            <div class="footer-email">

              <a href="mailto:${escapeHTML(email)}"
                 style="
                   color: #ffe097;
                   display: inline-flex;
                   align-items: center;
                   gap: 7px;
                   margin-bottom: 12px;
                   overflow-wrap: anywhere;
                 ">

                ${ICONS.mail}

                ${escapeHTML(email)}

              </a>

            </div>


            <div>
              © ${year} ${acronym}
            </div>


            <div class="footer-links">

              <a href="${siteURL("contact.html")}"
                 data-page="contact">

                Contact

              </a>

              <a href="${siteURL("portal/login.html")}"
                 data-page="login">

                Participant Portal

              </a>

              <a href="#top">

                Back to top

              </a>

            </div>

          </div>

        </div>

      </footer>

    `;


    renderHostOrganizations(footer);

  }


  /* ===================================================
     11. NOTICE DIALOG
  =================================================== */

  function createNoticeDialog() {

    if (
      document.getElementById("noticeDialog")
    ) {

      return;

    }


    document.body.insertAdjacentHTML(

      "beforeend",

      `
        <dialog id="noticeDialog"
                aria-labelledby="noticeTitle"
                aria-describedby="noticeMessage">

          <h2 id="noticeTitle"></h2>

          <p id="noticeMessage"></p>

          <form method="dialog">

            <button class="dialog-close"
                    type="submit"
                    autofocus>

              Close

            </button>

          </form>

        </dialog>
      `

    );

  }


  function showNotice(title, message) {

    createNoticeDialog();


    const dialog =
      document.getElementById("noticeDialog");

    const titleElement =
      document.getElementById("noticeTitle");

    const messageElement =
      document.getElementById("noticeMessage");


    const noticeTitle =
      title || "ACFPTO 2027";

    const noticeMessage =
      message ||
      "Further information will be announced soon.";


    if (
      !dialog ||
      !titleElement ||
      !messageElement
    ) {

      window.alert(
        noticeTitle + "\n\n" + noticeMessage
      );

      return;

    }


    titleElement.textContent = noticeTitle;

    messageElement.textContent = noticeMessage;


    if (
      typeof dialog.showModal === "function"
    ) {

      if (!dialog.open) {

        dialog.showModal();

      }

    } else {

      window.alert(
        noticeTitle + "\n\n" + noticeMessage
      );

    }

  }


  /* ===================================================
     12. NOTICE DIALOG CONTROLS
  =================================================== */

  function initializeDialog() {

    const dialog =
      document.getElementById("noticeDialog");

    if (!dialog) return;


    dialog.addEventListener(

      "click",

      event => {

        if (event.target !== dialog) return;


        const rect =
          dialog.getBoundingClientRect();


        const outside =

          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom;


        if (outside && dialog.open) {

          dialog.close();

        }

      }

    );

  }


  /* ===================================================
     13. MOBILE AND DESKTOP NAVIGATION
  =================================================== */

  function initializeNavigation() {

    const menuToggle =
      document.getElementById("menuToggle");

    const navigation =
      document.getElementById("navigation");

    const backdrop =
      document.getElementById("menuBackdrop");


    const dropdowns = navigation

      ? Array.from(
          navigation.querySelectorAll(
            ".nav-dropdown"
          )
        )

      : [];


    const desktopMedia =
      window.matchMedia("(min-width: 901px)");


    function closeDropdowns() {

      dropdowns.forEach(dropdown => {

        dropdown.open = false;

      });

    }


    function openMenu() {

      if (
        !navigation ||
        !menuToggle ||
        desktopMedia.matches
      ) {

        return;

      }


      navigation.classList.add("open");

      backdrop?.classList.add("visible");


      menuToggle.setAttribute(
        "aria-expanded",
        "true"
      );

      menuToggle.setAttribute(
        "aria-label",
        "Close navigation"
      );

    }


    function closeMenu(returnFocus = false) {

      const wasOpen =
        navigation?.classList.contains("open");


      navigation?.classList.remove("open");

      backdrop?.classList.remove("visible");


      menuToggle?.setAttribute(
        "aria-expanded",
        "false"
      );

      menuToggle?.setAttribute(
        "aria-label",
        "Open navigation"
      );


      closeDropdowns();


      if (returnFocus && wasOpen) {

        menuToggle?.focus();

      }

    }


    menuToggle?.addEventListener(

      "click",

      () => {

        if (
          navigation?.classList.contains("open")
        ) {

          closeMenu();

        } else {

          openMenu();

        }

      }

    );


    backdrop?.addEventListener(

      "click",

      () => closeMenu(true)

    );


    dropdowns.forEach(dropdown => {

      dropdown.addEventListener(

        "toggle",

        () => {

          if (!dropdown.open) return;


          dropdowns.forEach(other => {

            if (other !== dropdown) {

              other.open = false;

            }

          });

        }

      );

    });


    document.addEventListener(

      "click",

      event => {

        if (!(event.target instanceof Element)) {

          return;

        }


        if (!event.target.closest(".nav-dropdown")) {

          closeDropdowns();

        }


        if (

          navigation?.classList.contains("open") &&

          !navigation.contains(event.target) &&

          !menuToggle?.contains(event.target)

        ) {

          closeMenu();

        }

      }

    );


    document.addEventListener(

      "keydown",

      event => {

        if (event.key !== "Escape") return;


        const dialog =
          document.getElementById("noticeDialog");

        if (dialog?.open) return;


        const focusedDropdown =
          document.activeElement?.closest(
            ".nav-dropdown[open]"
          );


        if (
          desktopMedia.matches &&
          focusedDropdown
        ) {

          focusedDropdown.open = false;

          focusedDropdown
            .querySelector("summary")
            ?.focus();

        } else {

          closeMenu(true);

        }

      }

    );


    navigation?.addEventListener(

      "click",

      event => {

        if (event.target.closest?.("a")) {

          closeMenu();

        }

      }

    );


    const handleResize = event => {

      if (event.matches) {

        closeMenu();

      }

    };


    if (desktopMedia.addEventListener) {

      desktopMedia.addEventListener(
        "change",
        handleResize
      );

    } else if (desktopMedia.addListener) {

      desktopMedia.addListener(
        handleResize
      );

    }


    window.addEventListener(

      "pageshow",

      () => closeMenu()

    );


    return {

      closeMenu,

      closeDropdowns

    };

  }


  /* ===================================================
     14. PAGE AVAILABILITY
  =================================================== */

  const originalLinks = new WeakMap();


  function isPageReady(key) {

    const page = getPage(key);

    if (page?.ready !== true) {

      return false;

    }


    const portal = getConfig().portal;

    if (!portal) return true;


    if (key === "login") {

      return portal.enabled !== false;

    }


    if (key === "createAccount") {

      return (

        portal.enabled !== false &&

        portal.registrationEnabled !== false

      );

    }


    if (key === "submit") {

      return (

        portal.enabled !== false &&

        portal.abstractSubmissionEnabled !== false

      );

    }


    return true;

  }


  function synchronizePageLink(link) {

    if (!link.matches("a[data-page]")) {

      return;

    }


    const currentHref =
      link.getAttribute("href") || "";


    let state = originalLinks.get(link);


    if (!state) {

      state = {

        original: currentHref,

        applied: null

      };

      originalLinks.set(link, state);

    } else if (

      currentHref !== state.applied &&

      currentHref !== "#"

    ) {

      state.original = currentHref;

    }


    const key = link.dataset.page;

    const page = getPage(key);


    if (isPageReady(key)) {

      let target = safeURL(
        page.href || state.original
      );

      const original = safeURL(
        state.original
      );


      if (target && original) {

        const a = new URL(target);

        const b = new URL(original);


        if (

          a.origin === b.origin &&

          normalizePath(a.pathname) ===

          normalizePath(b.pathname) &&

          b.hash

        ) {

          a.hash = b.hash;

          target = a.href;

        }

      }


      if (target) {

        if (
          link.getAttribute("href") !== target
        ) {

          link.setAttribute(
            "href",
            target
          );

        }


        state.applied = target;

        link.removeAttribute(
          "aria-haspopup"
        );

        link.removeAttribute(
          "data-unavailable"
        );

        return;

      }

    }


    link.setAttribute(
      "href",
      "#"
    );

    link.setAttribute(
      "aria-haspopup",
      "dialog"
    );

    link.setAttribute(
      "data-unavailable",
      "true"
    );

    state.applied = "#";

  }


  /* ===================================================
     15. SYNCHRONIZE PAGE LINKS
  =================================================== */

  function synchronizePageLinks(root = document) {

    if (

      root instanceof Element &&

      root.matches("a[data-page]")

    ) {

      synchronizePageLink(root);

    }


    root.querySelectorAll?.("a[data-page]")
      .forEach(synchronizePageLink);

  }


  function initializePageLinks(controller) {

    synchronizePageLinks();


    function handlePageLink(event) {

      const link = event.target.closest?.(
        "a[data-page]"
      );

      if (!link) return;


      const key = link.dataset.page;

      const page = getPage(key);


      if (

        isPageReady(key) &&

        link.getAttribute("href") !== "#"

      ) {

        return;

      }


      event.preventDefault();


      controller.closeMenu();


      showNotice(

        page?.title ||

        link.textContent.trim() ||

        "ACFPTO 2027",


        page?.message ||

        "Further information will be announced soon."

      );

    }


    document.addEventListener(
      "click",
      handlePageLink
    );


    document.addEventListener(

      "auxclick",

      event => {

        if (event.button === 1) {

          handlePageLink(event);

        }

      }

    );


    const observer = new MutationObserver(

      mutations => {

        mutations.forEach(mutation => {

          mutation.addedNodes.forEach(node => {

            if (node instanceof Element) {

              synchronizePageLinks(node);

            }

          });


          if (

            mutation.type === "attributes" &&

            mutation.target instanceof Element

          ) {

            synchronizePageLink(
              mutation.target
            );

          }

        });

      }

    );


    observer.observe(document.body, {

      childList: true,

      subtree: true,

      attributes: true,

      attributeFilter: ["data-page"]

    });

  }


  /* ===================================================
     16. BACK TO TOP
  =================================================== */

  function initializeBackToTop() {

    document.getElementById("siteFooter")
      ?.addEventListener("click", event => {

        const link =
          event.target.closest?.('a[href="#top"]');

        if (!link) return;

        event.preventDefault();


        const reduceMotion =
          window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches;


        window.scrollTo({

          top: 0,

          behavior: reduceMotion
            ? "auto"
            : "smooth"

        });

      });

  }


  /* ===================================================
     17. PUBLIC SHARED FUNCTIONS
  =================================================== */

  window.ACFPTO_LAYOUT = {

    siteURL,

    showNotice,

    icons: ICONS,

    synchronizePageLinks,

    updateActiveNavigation

  };


  /* ===================================================
     18. INITIALIZE SHARED LAYOUT
  =================================================== */

  let initialized = false;


  function initialize() {

    if (initialized) return;

    initialized = true;


    if (!document.getElementById("top")) {

      document.body.id = "top";

    }


    /* Shared Header */

    renderHeader();


    /* Shared Footer */

    renderFooter();


    /* Academic Page Banner */

    renderAcademicBanner();


    /* Participant Portal Notices */

    createNoticeDialog();


    /* Navigation */

    const navigationController =
      initializeNavigation();


    initializePageLinks(
      navigationController
    );


    initializeDialog();

    initializeBackToTop();

    updateActiveNavigation();


    window.addEventListener(

      "hashchange",

      updateActiveNavigation

    );

  }


  if (document.readyState === "loading") {

    document.addEventListener(

      "DOMContentLoaded",

      initialize,

      { once: true }

    );

  } else {

    initialize();

  }

})();
