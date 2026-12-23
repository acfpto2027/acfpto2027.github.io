
/* =========================================
   ACFPTO 2027
   SHARED WEBSITE LAYOUT
   REFINED GOLD EDITION

   Header, Navigation, Hosted by,
   Footer, Mobile Menu, Notice Dialog
========================================= */

(() => {

  "use strict";


  /* =======================================
     01. WEBSITE CONFIGURATION
  ======================================== */

  const scriptURL = document.currentScript.src;

  const BASE_URL = new URL("./", scriptURL);


  function siteURL(path = "") {
    return new URL(path, BASE_URL).href;
  }


  function getConfig() {
    return window.ACFPTO_CONFIG || {};
  }


  function getPage(key) {
    return getConfig().pages?.[key];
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


  /* =======================================
     02. LOAD SHARED THEME
  ======================================== */

  function loadTheme() {

    const themeURL = siteURL("theme.css");

    const existingTheme = Array.from(
      document.querySelectorAll(
        'link[rel="stylesheet"]'
      )
    ).some(link => link.href === themeURL);

    if (existingTheme) return;

    const link = document.createElement("link");

    link.rel = "stylesheet";
    link.href = themeURL;

    document.head.appendChild(link);

  }


  loadTheme();


  /* =======================================
     03. SHARED ICONS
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
    `

  };


  /* =======================================
     04. NAVIGATION CONFIGURATION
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
          label: "Conference Programme",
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
     05. ACTIVE PAGE
  ======================================== */

  function normalizePath(path) {

    return path.replace(
      /\/index\.html$/,
      "/"
    );

  }


  function isCurrentPage(href) {

    if (!href || href === "#") {
      return false;
    }

    try {

      const target = new URL(
        href,
        BASE_URL
      );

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

      if (target.hash) {
        return target.hash === current.hash;
      }

      return !current.hash;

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

        const active =
          isCurrentPage(link.getAttribute("href"));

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


        const current = new URL(
          window.location.href
        );

        const active = Array.from(
          dropdown.querySelectorAll("a")
        ).some(link => {

          if (link.getAttribute("href") === "#") {
            return false;
          }

          const target = new URL(
            link.href,
            BASE_URL
          );

          return (

            target.origin === current.origin &&

            normalizePath(target.pathname) ===

            normalizePath(current.pathname)

          );

        });


        summary.classList.toggle(
          "active",
          active
        );

        summary.style.fontWeight =
          active ? "700" : "";

      });

  }


  /* =======================================
     06. RENDER NAVIGATION
  ======================================== */

  function renderNavigation() {

    return NAVIGATION.map(item => {

      if (item.children) {

        const children = item.children
          .map(child => {

            const pageAttribute = child.page

              ? `data-page="${child.page}"`

              : "";


            return `
              <a href="${siteURL(child.href)}"
                 ${pageAttribute}>

                ${escapeHTML(child.label)}

              </a>
            `;

          }).join("");


        return `
          <details class="nav-dropdown">

            <summary>

              ${escapeHTML(item.label)}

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

          ${escapeHTML(item.label)}

        </a>
      `;

    }).join("");

  }


  /* =======================================
     07. RENDER HEADER
  ======================================== */

  function renderHeader() {

    const header =
      document.getElementById("siteHeader");

    if (!header) return;


    const config = getConfig();

    const conference =
      config.conference || {};

    const host =
      config.host || {};


    const acronym =
      escapeHTML(conference.acronym || "ACFPTO");

    const year =
      escapeHTML(conference.year || 2027);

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
           aria-hidden="true">

      </div>

    `;

  }


  /* =======================================
     08. HOST ORGANIZATIONS
  ======================================== */

  function renderHostOrganizations(footer) {

    const config = getConfig();

    if (config.features?.showHostLogos === false) {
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


    if (organizations.length === 0) return;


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


      const website =
        safeURL(item.website);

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


  /* =======================================
     09. RENDER FOOTER
  ======================================== */

  function renderFooter() {

    const footer =
      document.getElementById("siteFooter");

    if (!footer) return;


    const config = getConfig();

    const conference =
      config.conference || {};

    const host =
      config.host || {};


    const acronym =
      escapeHTML(conference.acronym || "ACFPTO");

    const year =
      escapeHTML(conference.year || 2027);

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

            © ${year} ${acronym}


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


  /* =======================================
     10. NOTICE DIALOG
  ======================================== */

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
                    type="submit">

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


    if (
      !dialog ||
      !titleElement ||
      !messageElement
    ) {
      return;
    }


    titleElement.textContent =
      title || "ACFPTO 2027";


    messageElement.textContent =
      message ||
      "Further information will be announced soon.";


    if (typeof dialog.showModal === "function") {

      if (!dialog.open) {
        dialog.showModal();
      }

    } else {

      window.alert(
        titleElement.textContent +
        "\n\n" +
        messageElement.textContent
      );

    }

  }


  /* =======================================
     11. MOBILE NAVIGATION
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

      if (!navigation || !menuToggle) {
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

      backdrop?.setAttribute(
        "aria-hidden",
        "false"
      );

    }


    function closeMenu(returnFocus = false) {

      const wasOpen =
        navigation?.classList.contains("open");


      navigation?.classList.remove("open");

      backdrop?.classList.remove("visible");

      backdrop?.setAttribute(
        "aria-hidden",
        "true"
      );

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

        if (navigation?.classList.contains("open")) {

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

      dropdown.addEventListener("toggle", () => {

        if (!dropdown.open) return;

        dropdowns.forEach(other => {

          if (other !== dropdown) {
            other.open = false;
          }

        });

      });

    });


    document.addEventListener("click", event => {

      if (
        event.target instanceof Element &&
        !event.target.closest(".nav-dropdown")
      ) {
        closeDropdowns();
      }

    });


    document.addEventListener("keydown", event => {

      if (event.key === "Escape") {
        closeMenu(true);
      }

    });


    navigation?.addEventListener("click", event => {

      if (event.target.closest?.("a")) {
        closeMenu();
      }

    });


    const desktopMedia =
      window.matchMedia("(min-width: 901px)");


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

    } else {

      desktopMedia.addListener(handleResize);

    }


    return {

      closeMenu,

      closeDropdowns

    };

  }


  /* =======================================
     12. PAGE AVAILABILITY
  ======================================== */

  const originalLinks = new WeakMap();


  function synchronizePageLink(link) {

    if (!link.matches("a[data-page]")) return;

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


    const page =
      getPage(link.dataset.page);


    if (page?.ready === true) {

      let target = safeURL(
        page.href || state.original
      );

      const original =
        safeURL(state.original);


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

        link.setAttribute(
          "href",
          target
        );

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


    link.setAttribute("href", "#");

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

      const page = getPage(
        link.dataset.page
      );


      if (
        page?.ready === true &&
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

            synchronizePageLink(mutation.target);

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


  /* =======================================
     13. NOTICE DIALOG CONTROL
  ======================================== */

  function initializeDialog() {

    const dialog =
      document.getElementById("noticeDialog");

    if (!dialog) return;


    dialog.addEventListener("click", event => {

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

    });

  }


  /* =======================================
     14. SHARED PUBLIC FUNCTIONS
  ======================================== */

  window.ACFPTO_LAYOUT = {

    siteURL,

    showNotice,

    icons: ICONS,

    synchronizePageLinks,

    updateActiveNavigation

  };


  /* =======================================
     15. INITIALIZE SHARED LAYOUT
  ======================================== */

  function initialize() {

    if (!document.getElementById("top")) {

      document.body.id = "top";

    }


    renderHeader();

    renderFooter();

    createNoticeDialog();


    const navigationController =
      initializeNavigation();


    initializePageLinks(
      navigationController
    );

    initializeDialog();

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
