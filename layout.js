
/* =========================================
   ACFPTO 2027
   SHARED WEBSITE LAYOUT

   Header, Navigation, Footer
   Mobile Menu, Dropdowns, Notice Dialog
   Central Page Routing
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


  function getConfig() {

    return window.ACFPTO_CONFIG || {};

  }


  function getPage(pageKey) {

    return (getConfig().pages || {})[pageKey];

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

          href: "submission.html"

        },

        {

          label: "Important Dates",

          href: "submission.html#dates"

        },

        {

          label: "Conference Topics",

          href: "submission.html#conference-topics"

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

          href: "registration.html#guidelines",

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

          href: "venue.html"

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
     04. SAFE URL AND PAGE ROUTING
  ======================================== */

  const originalLinks = new WeakMap();


  function safeSiteURL(path) {

    if (typeof path !== "string" || !path.trim()) {

      return "";

    }


    try {

      const url = new URL(path, BASE_URL);


      if (

        url.protocol !== "http:" &&

        url.protocol !== "https:"

      ) {

        return "";

      }


      return url.href;

    } catch {

      return "";

    }

  }


  function normalizePath(path) {

    return path.replace(/\/index\.html$/, "/");

  }


  function matchesCurrentPath(href) {

    if (!href || href === "#") return false;


    try {

      const target = new URL(href, BASE_URL);


      return (

        target.origin === window.location.origin &&

        normalizePath(target.pathname) ===

        normalizePath(window.location.pathname)

      );

    } catch {

      return false;

    }

  }


  function resolvePageHref(pageKey, originalHref) {

    const page = getPage(pageKey);


    const configuredHref = safeSiteURL(

      page?.href || ""

    );


    const requestedHref = safeSiteURL(

      originalHref || ""

    );


    if (!configuredHref) {

      return requestedHref;

    }


    /* Preserve valid section anchors */

    if (requestedHref) {

      const configured = new URL(configuredHref);

      const requested = new URL(requestedHref);


      const samePage =

        configured.origin === requested.origin &&

        normalizePath(configured.pathname) ===

        normalizePath(requested.pathname);


      if (samePage && requested.hash) {

        configured.hash = requested.hash;

        return configured.href;

      }

    }


    /* Use the route defined in config.js */

    return configuredHref;

  }


  /* =======================================
     05. RENDER NAVIGATION
  ======================================== */

  function renderNavigation() {

    return NAVIGATION.map(item => {

      if (item.children) {

        const children = item.children.map(child => {

          const pageAttribute = child.page

            ? `data-page="${child.page}"`

            : "";


          return `

            <a href="${siteURL(child.href)}"
               ${pageAttribute}>

              ${child.label}

            </a>

          `;

        }).join("");


        return `

          <details class="nav-dropdown">

            <summary>

              ${item.label}

              <span class="nav-chevron"></span>

            </summary>

            <div class="dropdown-menu">

              ${children}

            </div>

          </details>

        `;

      }


      const pageAttribute = item.page

        ? `data-page="${item.page}"`

        : "";


      return `

        <a href="${siteURL(item.href)}"
           ${pageAttribute}>

          ${item.label}

        </a>

      `;

    }).join("");

  }


  /* =======================================
     06. RENDER HEADER

     Preserve original structure and styling.
  ======================================== */

  function renderHeader() {

    const header =

      document.getElementById("siteHeader");


    if (!header) return;


    header.innerHTML = `

      <header class="site-header">

        <div class="header-top">

          <div class="container header-inner">


            <!-- Conference Brand -->

            <a class="brand"
               href="${siteURL("index.html")}"
               aria-label="ACFPTO 2027 Home">

              ${ICONS.logo}

              <span>

                ACFPTO

                <span class="brand-year">2027</span>

              </span>

            </a>


            <!-- Host Organization -->

            <div class="host">

              Department of Mathematics and Statistics<br>

              <span>Thammasat University</span>

            </div>


            <!-- Account Actions -->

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


            <!-- Mobile Menu -->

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


        <!-- Main Navigation -->

        <div class="navigation-bar">

          <nav class="container navigation"
               id="navigation"
               aria-label="Main navigation">

            ${renderNavigation()}

          </nav>

        </div>

      </header>


      <!-- Mobile Menu Backdrop -->

      <div class="menu-backdrop"
           id="menuBackdrop"
           aria-hidden="true"></div>

    `;

  }


  /* =======================================
     07. RENDER FOOTER
  ======================================== */

  function renderFooter() {

    const footer =

      document.getElementById("siteFooter");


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
     08. SYNCHRONIZE PAGE LINKS

     Correct outdated links automatically
     using the central config.js settings.
  ======================================== */

  function synchronizePageLink(link) {

    if (!(link instanceof HTMLAnchorElement)) {

      return;

    }


    const pageKey = link.dataset.page;

    if (!pageKey) return;


    if (!originalLinks.has(link)) {

      originalLinks.set(

        link,

        link.getAttribute("href") || ""

      );

    }


    const originalHref = originalLinks.get(link);

    const page = getPage(pageKey);


    /* Available page */

    if (page?.ready === true) {

      const destination = resolvePageHref(

        pageKey,

        originalHref

      );


      if (destination) {

        link.href = destination;

        link.removeAttribute("aria-haspopup");

        link.removeAttribute("data-unavailable");

        return;

      }

    }


    /* Unavailable page */

    link.setAttribute("href", "#");

    link.setAttribute("aria-haspopup", "dialog");

    link.setAttribute("data-unavailable", "true");

  }


  function synchronizePageLinks(root = document) {

    if (

      root instanceof HTMLAnchorElement &&

      root.matches("a[data-page]")

    ) {

      synchronizePageLink(root);

    }


    if (root.querySelectorAll) {

      root.querySelectorAll("a[data-page]")

        .forEach(synchronizePageLink);

    }

  }


  /* =======================================
     09. UPDATE ACTIVE NAVIGATION
  ======================================== */

  function updateActiveNavigation() {

    const navigation =

      document.getElementById("navigation");


    if (!navigation) return;


    /* Main links */

    navigation.querySelectorAll(":scope > a")

      .forEach(link => {

        const active =

          matchesCurrentPath(

            link.getAttribute("href")

          );


        link.classList.toggle("active", active);


        if (active) {

          link.setAttribute("aria-current", "page");

        } else {

          link.removeAttribute("aria-current");

        }

      });


    /* Dropdown groups */

    navigation.querySelectorAll(".nav-dropdown")

      .forEach(dropdown => {

        const summary =

          dropdown.querySelector("summary");


        const links = Array.from(

          dropdown.querySelectorAll(".dropdown-menu a")

        );


        const matchingLinks = links.filter(link =>

          matchesCurrentPath(

            link.getAttribute("href")

          )

        );


        const groupActive = matchingLinks.length > 0;


        dropdown.classList.toggle(

          "active",

          groupActive

        );


        if (summary) {

          summary.style.color = groupActive

            ? "var(--gold)"

            : "";


          summary.style.fontWeight = groupActive

            ? "700"

            : "";

        }


        /* Reset child states */

        links.forEach(link => {

          link.removeAttribute("aria-current");

        });


        /* Select the exact section when possible */

        let currentLink = matchingLinks.find(link => {

          const target = new URL(link.href);

          return target.hash === window.location.hash;

        });


        /* Fall back to the main page link */

        if (!currentLink) {

          currentLink = matchingLinks.find(link => {

            return !new URL(link.href).hash;

          });

        }


        if (currentLink) {

          currentLink.setAttribute(

            "aria-current",

            new URL(currentLink.href).hash

              ? "location"

              : "page"

          );

        }

      });

  }


  /* =======================================
     10. NOTICE DIALOG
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


    titleElement.textContent =

      title || "ACFPTO 2027";


    messageElement.textContent =

      message ||

      "Further information will be announced soon.";


    if (!dialog.open) {

      dialog.showModal();

    }

  }


  /* =======================================
     11. MOBILE MENU CONTROL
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


    /* Mobile menu toggle */

    menuToggle?.addEventListener("click", () => {

      const isOpen =

        navigation?.classList.contains("open");


      if (isOpen) {

        closeMenu();

      } else {

        openMenu();

      }

    });


    /* Close when clicking the backdrop */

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


    /* Click outside dropdown */

    document.addEventListener("click", event => {

      if (!(event.target instanceof Element)) return;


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


    /* Close navigation after selecting a link */

    navigation?.addEventListener("click", event => {

      if (!(event.target instanceof Element)) return;


      if (event.target.closest("a")) {

        closeMenu();

      }

    });


    /* Reset mobile overlay on desktop */

    const desktopMedia =

      window.matchMedia("(min-width: 901px)");


    const handleDesktopChange = event => {

      if (event.matches) {

        closeMenu();

      }

    };


    if (desktopMedia.addEventListener) {

      desktopMedia.addEventListener(

        "change",

        handleDesktopChange

      );

    } else if (desktopMedia.addListener) {

      desktopMedia.addListener(

        handleDesktopChange

      );

    }


    return {

      closeMenu,

      closeDropdowns

    };

  }


  /* =======================================
     12. PAGE AVAILABILITY

     Available pages use config.js routes.
     Unavailable pages display a notice.
  ======================================== */

  function initializePageLinks(navigationController) {

    function handlePageLink(event) {

      if (!(event.target instanceof Element)) {

        return;

      }


      const link =

        event.target.closest("a[data-page]");


      if (!link) return;


      if (

        event.type === "auxclick" &&

        event.button !== 1

      ) {

        return;

      }


      const pageKey = link.dataset.page;

      const page = getPage(pageKey);


      synchronizePageLink(link);


      /* Allow access to available pages */

      if (

        page?.ready === true &&

        link.getAttribute("data-unavailable") !== "true"

      ) {

        return;

      }


      /* Prevent unavailable page navigation */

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

    }


    document.addEventListener(

      "click",

      handlePageLink

    );


    document.addEventListener(

      "auxclick",

      handlePageLink

    );

  }


  /* =======================================
     13. DYNAMIC LINKS

     Supports links added later by home.js
     and other page scripts.
  ======================================== */

  function observeDynamicLinks() {

    const observer = new MutationObserver(records => {

      records.forEach(record => {

        record.addedNodes.forEach(node => {

          if (

            node instanceof Element ||

            node instanceof DocumentFragment

          ) {

            synchronizePageLinks(node);

          }

        });

      });

    });


    observer.observe(document.body, {

      childList: true,

      subtree: true

    });

  }


  /* =======================================
     14. NOTICE DIALOG CONTROL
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

        event.clientY < rect.top ||

        event.clientX > rect.right ||

        event.clientY > rect.bottom;


      if (outside) {

        dialog.close();

      }

    });

  }


  /* =======================================
     15. SHARED PUBLIC FUNCTIONS
  ======================================== */

  window.ACFPTO_LAYOUT = {

    siteURL,

    showNotice,

    icons: ICONS,

    synchronizePageLinks,

    updateActiveNavigation

  };


  /* =======================================
     16. INITIALIZE SHARED LAYOUT
  ======================================== */

  function initialize() {

    renderHeader();

    renderFooter();

    createNoticeDialog();


    /* Synchronize existing links */

    synchronizePageLinks();


    /* Highlight current navigation */

    updateActiveNavigation();


    const navigationController =

      initializeNavigation();


    initializePageLinks(navigationController);

    initializeDialog();


    /* Support same-page section navigation */

    window.addEventListener(

      "hashchange",

      updateActiveNavigation

    );


    /* Support dynamically generated links */

    observeDynamicLinks();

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
