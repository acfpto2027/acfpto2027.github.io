/* =========================================
   ACFPTO 2027
   SHARED WEBSITE LAYOUT

   Header, Navigation, Footer
   Mobile Menu, Dropdowns, Notice Dialog
========================================= */

(() => {

  "use strict";


  /* =======================================
     01. WEBSITE PATH
  ======================================== */

  const scriptURL = document.currentScript.src;

  const BASE_URL = new URL("./", scriptURL);

  function siteURL(path = "") {
    return new URL(path, BASE_URL).href;
  }


  /* =======================================
     02. SHARED ICONS
  ======================================== */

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

        <circle cx="50" cy="35"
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
           aria-hidden="true">

        <path d="M6 18L18 6M7 6h11v11"/>

      </svg>
    `

  };


  /* =======================================
     03. NAVIGATION CONFIGURATION
  ======================================== */

  const NAVIGATION = [

    {
      label: "Home",
      href: "index.html"
    },

    {
      label: "About",

      children: [

        {
          label: "About ACFPTO",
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
          label: "Conference Schedule",
          href: "programme.html",
          page: "programme"
        },

        {
          label: "Invited Speakers",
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
          href: "index.html#call-for-abstracts"
        },

        {
          label: "Important Dates",
          href: "index.html#dates"
        },

        {
          label: "Conference Topics",
          href: "index.html#conference-topics"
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
          label: "Registration Fees",
          href: "registration.html#fees",
          page: "fees"
        },

        {
          label: "Registration Guidelines",
          href: "registration.html",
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
          href: "index.html#venue"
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


  /* =======================================
     04. ACTIVE PAGE
  ======================================== */

  function normalizePath(path) {

    return path.replace(/\/index\.html$/, "/");

  }


  function isCurrentPage(href) {

    if (!href || href.includes("#")) {
      return false;
    }

    const target = new URL(siteURL(href));

    return normalizePath(target.pathname) ===
           normalizePath(window.location.pathname);

  }


  /* =======================================
     05. RENDER NAVIGATION
  ======================================== */

  function renderNavigation() {

    return NAVIGATION.map(item => {

      if (item.children) {

        const active = item.children.some(child =>
          isCurrentPage(child.href)
        );

        const children = item.children.map(child => {

          const pageAttribute = child.page
            ? `data-page="${child.page}"`
            : "";

          const currentAttribute = isCurrentPage(child.href)
            ? 'aria-current="page"'
            : "";

          return `

            <a href="${siteURL(child.href)}"
               ${pageAttribute}
               ${currentAttribute}>

              ${child.label}

            </a>

          `;

        }).join("");

        return `

          <details class="nav-dropdown">

            <summary ${active
              ? 'style="color:var(--gold);font-weight:700"'
              : ""}>

              ${item.label}

              <span class="nav-chevron"></span>

            </summary>

            <div class="dropdown-menu">

              ${children}

            </div>

          </details>

        `;

      }


      const active = isCurrentPage(item.href);

      const pageAttribute = item.page
        ? `data-page="${item.page}"`
        : "";

      return `

        <a href="${siteURL(item.href)}"
           class="${active ? "active" : ""}"
           ${active ? 'aria-current="page"' : ""}
           ${pageAttribute}>

          ${item.label}

        </a>

      `;

    }).join("");

  }


  /* =======================================
     06. RENDER HEADER
  ======================================== */

  function renderHeader() {

    const header = document.getElementById("siteHeader");

    if (!header) return;

    header.innerHTML = `

      <header class="site-header">

        <div class="header-top">

          <div class="container header-inner">

            <a class="brand"
               href="${siteURL("index.html")}"
               aria-label="ACFPTO 2027 Home">

              ${ICONS.logo}

              <span>

                ACFPTO

                <span class="brand-year">2027</span>

              </span>

            </a>


            <div class="host">

              Department of Mathematics and Statistics<br>

              <span>Thammasat University</span>

            </div>


            <div class="account-actions">

              <a class="account-button"
                 href="${siteURL("portal/login.html")}"
                 data-page="login">

                ${ICONS.user}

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


  /* =======================================
     07. RENDER FOOTER
  ======================================== */

  function renderFooter() {

    const footer = document.getElementById("siteFooter");

    if (!footer) return;

    footer.innerHTML = `

      <footer class="site-footer">

        <div class="container footer-inner">

          <div>

            <div class="footer-brand">

              ACFPTO

              <span class="brand-year">2027</span>

            </div>


            <div class="footer-host">

              Department of Mathematics and Statistics<br>

              Faculty of Science and Technology<br>

              Thammasat University

            </div>

          </div>


          <div class="footer-right">

            © 2027 ACFPTO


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

  }


  /* =======================================
     08. NOTICE DIALOG
  ======================================== */

  function createNoticeDialog() {

    if (document.getElementById("noticeDialog")) {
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

            <button class="dialog-close">

              Close

            </button>

          </form>

        </dialog>

      `
    );

  }


  function showNotice(title, message) {

    const dialog =
      document.getElementById("noticeDialog");

    const titleElement =
      document.getElementById("noticeTitle");

    const messageElement =
      document.getElementById("noticeMessage");

    if (!dialog || !titleElement || !messageElement) {
      return;
    }

    titleElement.textContent = title;

    messageElement.textContent = message ||
      "Further information will be announced soon.";

    if (!dialog.open) {
      dialog.showModal();
    }

  }


  /* =======================================
     09. MOBILE MENU CONTROL
  ======================================== */

  function initializeNavigation() {

    const menuToggle =
      document.getElementById("menuToggle");

    const navigation =
      document.getElementById("navigation");

    const backdrop =
      document.getElementById("menuBackdrop");

    const dropdowns =
      document.querySelectorAll(".nav-dropdown");


    function closeDropdowns() {

      dropdowns.forEach(dropdown => {
        dropdown.open = false;
      });

    }


    function openMenu() {

      if (!navigation || !menuToggle || !backdrop) {
        return;
      }

      navigation.classList.add("open");

      backdrop.classList.add("visible");

      menuToggle.setAttribute(
        "aria-expanded", "true"
      );

      menuToggle.setAttribute(
        "aria-label", "Close navigation"
      );

    }


    function closeMenu(returnFocus = false) {

      const wasOpen =
        navigation?.classList.contains("open");

      navigation?.classList.remove("open");

      backdrop?.classList.remove("visible");

      menuToggle?.setAttribute(
        "aria-expanded", "false"
      );

      menuToggle?.setAttribute(
        "aria-label", "Open navigation"
      );

      closeDropdowns();

      if (returnFocus && wasOpen) {

        menuToggle?.focus();

      }

    }


    /* Mobile menu toggle */

    menuToggle?.addEventListener("click", () => {

      const isOpen =
        navigation.classList.contains("open");

      if (isOpen) {

        closeMenu();

      } else {

        openMenu();

      }

    });


    /* Click the overlay to close */

    backdrop?.addEventListener("click", () => {

      closeMenu(true);

    });


    /* Only one dropdown open at a time */

    dropdowns.forEach(dropdown => {

      dropdown.addEventListener("toggle", () => {

        if (!dropdown.open) return;

        dropdowns.forEach(other => {

          if (other !== dropdown) {
            other.open = false;
          }

        });

      });

    });


    /* Click outside a dropdown to close */

    document.addEventListener("click", event => {

      if (!event.target.closest(".nav-dropdown")) {

        closeDropdowns();

      }

    });


    /* Escape key */

    document.addEventListener("keydown", event => {

      if (event.key === "Escape") {

        closeMenu(true);

      }

    });


    /* Close the navigation after selecting a link */

    navigation?.addEventListener("click", event => {

      if (event.target.closest("a")) {

        closeMenu();

      }

    });


    /* Reset the mobile overlay on desktop */

    const desktopMedia =
      window.matchMedia("(min-width: 901px)");

    desktopMedia.addEventListener("change", event => {

      if (event.matches) {

        closeMenu();

      }

    });


    return {

      closeMenu,

      closeDropdowns

    };

  }


  /* =======================================
     10. PAGE AVAILABILITY

     Reads shared data from config.js.
     Pages that are not yet ready display
     a notice instead of a 404 error.
  ======================================== */

  function initializePageLinks(navigationController) {

    document.addEventListener("click", event => {

      const link =
        event.target.closest("a[data-page]");

      if (!link) return;


      const pageKey = link.dataset.page;

      const config =
        window.ACFPTO_CONFIG || {};

      const pages =
        config.pages || {};

      const page = pages[pageKey];


      if (page?.ready === true) {

        return;

      }


      event.preventDefault();

      navigationController.closeMenu();


      const title =
        page?.title ||
        link.textContent.trim() ||
        "ACFPTO 2027";


      const message =
        page?.message ||
        "Further information will be announced soon.";


      showNotice(title, message);

    });

  }


  /* =======================================
     11. CLOSE NOTICE DIALOG
  ======================================== */

  function initializeDialog() {

    const dialog =
      document.getElementById("noticeDialog");

    if (!dialog) return;

    dialog.addEventListener("click", event => {

      if (event.target !== dialog) return;

      const rect = dialog.getBoundingClientRect();

      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (outside) {

        dialog.close();

      }

    });

  }


  /* =======================================
     12. SHARED PUBLIC FUNCTIONS
  ======================================== */

  window.ACFPTO_LAYOUT = {

    siteURL,

    showNotice,

    icons: ICONS

  };


  /* =======================================
     13. INITIALIZE SHARED LAYOUT
  ======================================== */

  function initialize() {

    renderHeader();

    renderFooter();

    createNoticeDialog();

    const navigationController =
      initializeNavigation();

    initializePageLinks(navigationController);

    initializeDialog();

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
