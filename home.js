
/* =====================================================
   ACFPTO 2027
   HOME PAGE CONTROLLER

   THEME B — REFINED GOLD

   Important Dates — Style A
   Full year in every date
   Mobile responsive
   Original mathematical animation retained
   Additional invited speakers announcement

   Requires:
   config.js, layout.js, style.css, theme.css
===================================================== */

(() => {

  "use strict";

  /* ===================================================
     01. CONFIGURATION
  =================================================== */

  const CONFIG = window.ACFPTO_CONFIG;

  if (!CONFIG) {
    console.error("ACFPTO configuration was not loaded.");
    return;
  }

  const FEATURES = CONFIG.features || {};
  const DISPLAY = CONFIG.homeDisplay || {};

  const SVG_NS = "http://www.w3.org/2000/svg";

  const getLayout = () => window.ACFPTO_LAYOUT || {};


  /* ===================================================
     02. HELPER FUNCTIONS
  =================================================== */

  function getElement(id) {
    return document.getElementById(id);
  }

  function setText(id, value) {

    const element = getElement(id);

    if (element && value !== undefined) {
      element.textContent = value ?? "";
    }

  }

  function setVisible(id, visible) {

    const element = getElement(id);

    if (element) {
      element.hidden = !visible;
    }

  }

  function featureEnabled(name) {
    return FEATURES[name] !== false;
  }

  function siteURL(path = "") {

    const layout = getLayout();

    if (typeof layout.siteURL === "function") {
      return layout.siteURL(path);
    }

    return new URL(path, window.location.href).href;

  }

  function safeURL(value) {

    if (!value) return null;

    try {

      const url = new URL(value, siteURL());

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

  function createNode(tag, className, content) {

    const element = document.createElement(tag);

    if (className) {
      element.className = className;
    }

    if (content !== undefined) {
      element.textContent = content;
    }

    return element;

  }

  function createArrow() {

    const wrapper = createNode("span");

    wrapper.innerHTML =
      getLayout().icons?.arrow ||

      `<svg class="arrow-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true">
         <path d="M6 18L18 6M7 6h11v11"/>
       </svg>`;

    return wrapper.firstElementChild;

  }

  function createIcon(path, size = 24) {

    const svg = document.createElementNS(SVG_NS, "svg");

    svg.setAttribute("width", size);
    svg.setAttribute("height", size);
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.7");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    svg.innerHTML = path;

    return svg;

  }

  function createPageLink(label, pageKey, href, className) {

    const link = createNode("a", className, label);

    link.href = safeURL(
      CONFIG.pages?.[pageKey]?.href || href
    ) || "#";

    link.dataset.page = pageKey;

    return link;

  }


  /* ===================================================
     03. HOME PAGE STYLES
  =================================================== */

  function installHomeStyles() {

    if (getElement("acfptoHomeStyles")) return;

    const style = document.createElement("style");

    style.id = "acfptoHomeStyles";

    style.textContent = `

      /* ================================================
         IMPORTANT DATES — STYLE A
      ================================================= */

      #dates {
        background: #ffffff;
      }

      #dates .dates-heading {
        margin-bottom: 22px;
      }

      #dates .dates-period {
        margin: 7px 0 0;
        font-size: 14px;
        color: #667085;
      }

      #dates .dates-heading .section-title {
        margin-bottom: 0;
      }

      .home-dates-panel {
        width: 100%;
        min-width: 0;
      }

      .home-date-table {
        width: 100%;
        table-layout: fixed;
        border-collapse: collapse;
        border: 1px solid #dedbd3;
        background: #ffffff;
        color: #101f3b;
      }

      .home-date-table col:first-child {
        width: 40%;
      }

      .home-date-table col:nth-child(2),
      .home-date-table col:nth-child(3) {
        width: 30%;
      }

      .home-date-table th,
      .home-date-table td {
        box-sizing: border-box;
        padding: 20px 18px;
        vertical-align: middle;
        border-bottom: 1px solid #e5e1d8;
        line-height: 1.5;
      }

      .home-date-table thead th {
        font-size: 16px;
        font-weight: 750;
        text-align: center;
      }

      .home-date-table .date-activity-heading {
        text-align: left;
        background: #f5f3ee;
        color: #101f3b;
      }

      .home-date-table .date-early-heading {
        background: #ddb56b;
        color: #101f3b;
      }

      .home-date-table .date-regular-heading {
        background: #101f3b;
        color: #ffffff;
      }

      .home-date-table tbody th {
        text-align: left;
        font-size: 15px;
        font-weight: 650;
        overflow-wrap: break-word;
      }

      .home-date-table tbody td {
        text-align: center;
        font-size: 16px;
        font-weight: 650;
        border-left: 1px solid #e5e1d8;
        white-space: normal;
      }

      .home-date-table tbody td:first-of-type {
        color: #80591e;
      }

      .home-date-table tbody tr:nth-child(even) {
        background: #faf9f6;
      }


      /* Conference dates strip */

      .home-conference-dates {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 16px;
        padding: 22px 18px;
        margin-top: 14px;
        background: #f5f2eb;
        text-align: left;
      }

      .home-conference-dates > svg {
        flex-shrink: 0;
        color: #a77b35;
      }

      .home-conference-label {
        font-size: 11px;
        letter-spacing: .1em;
        font-weight: 700;
        color: #687386;
        margin: 0 0 4px;
      }

      .home-conference-date-value {
        font-size: 24px;
        font-weight: 750;
        line-height: 1.3;
        color: #101f3b;
        margin: 0;
      }


      /* ================================================
         CALL FOR ABSTRACTS
      ================================================= */

      #call-for-abstracts {
        background: #faf8f3;
      }

      #call-for-abstracts .home-call-layout {
        display: grid;
        grid-template-columns:
          minmax(0, 1.15fr)
          minmax(0, .85fr);
        align-items: start;
        gap: clamp(28px, 5vw, 64px);
      }

      .home-call-main,
      .home-call-side {
        min-width: 0;
      }

      .home-call-accent {
        width: 56px;
        height: 4px;
        background: #b88736;
        margin-bottom: 17px;
      }

      .home-call-opening {
        display: flex;
        align-items: center;
        gap: 18px;
        margin: 22px 0;
      }

      .home-call-calendar {
        flex: 0 0 88px;
        min-height: 100px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        padding: 12px 8px;
        gap: 2px;
        color: #ffffff;
        background: #101f3b;
      }

      .home-call-month {
        color: #ffe097;
        font-size: 10px;
        letter-spacing: .08em;
        font-weight: 750;
        text-transform: uppercase;
      }

      .home-call-day {
        color: #ffffff;
        font-size: 35px;
        font-weight: 800;
        line-height: 1.1;
      }

      .home-call-year {
        color: #d7dfec;
        font-size: 12px;
      }

      .home-call-opening-label {
        font-size: 17px;
        font-weight: 750;
        line-height: 1.4;
        color: #101f3b;
      }

      .home-call-opening-date {
        font-size: 14px;
        color: #536174;
        margin-top: 7px;
      }


      /* Abstract templates */

      .home-template-card {
        padding: 24px;
        background: #ffffff;
        border: 1px solid #dfdbd2;
        border-top: 3px solid #ddb56b;
        margin-bottom: 25px;
      }

      .home-template-main {
        display: flex;
        align-items: center;
        gap: 15px;
        margin-bottom: 20px;
      }

      .home-template-icon {
        display: grid;
        place-items: center;
        width: 54px;
        height: 60px;
        flex-shrink: 0;
        background: #f5f0e5;
        color: #9b6d26;
      }

      .home-template-title {
        font-size: 18px;
        font-weight: 750;
        line-height: 1.45;
        color: #101f3b;
        margin: 0 0 6px;
      }

      .home-template-description {
        font-size: 13px;
        line-height: 1.65;
        color: #667085;
        margin: 0;
      }

      .home-template-button {
        display: flex;
        align-items: center;
        justify-content: space-between;
        box-sizing: border-box;
        gap: 12px;
        padding: 15px 18px;
        min-height: 48px;
        width: 100%;
        background: #ddb56b;
        color: #101f3b;
        font-size: 14px;
        line-height: 1.4;
        font-weight: 750;
        text-decoration: none;
        border: 1px solid #ddb56b;
        border-radius: 0;
        transition: background .2s;
      }

      .home-template-button:hover {
        background: #ffe097;
        border-color: #ffe097;
        color: #101f3b;
      }

      .home-template-button svg {
        flex-shrink: 0;
        width: 20px;
        height: 20px;
      }

      .home-template-button:focus-visible {
        outline: 2px solid #101f3b;
        outline-offset: 3px;
      }

      #call-for-abstracts .call-actions {
        gap: 16px;
      }


      /* ================================================
         PLENARY SPEAKERS
      ================================================= */

      #speakerGrid.home-plenary-grid {
        display: grid;
        grid-template-columns:
          repeat(2, minmax(0, 1fr));
        gap: 24px;
        width: 100%;
      }

      #speakerGrid.home-plenary-grid .speaker-card {
        display: grid;
        grid-template-columns: 42% minmax(0, 1fr);
        min-width: 0;
        background: #ffffff;
        border: 1px solid #e2ddd3;
        border-top: 3px solid #ddb56b;
        border-radius: 0;
        overflow: hidden;
      }

      #speakerGrid .home-speaker-photo-wrap {
        position: relative;
        min-height: 230px;
        overflow: hidden;
        background: #ebe8e1;
      }

      #speakerGrid
      .home-speaker-photo-wrap
      .speaker-photo {
        display: block;
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        max-width: none;
        object-fit: cover;
        object-position: center 25%;
        border-radius: 0;
        opacity: 0;
      }

      #speakerGrid
      .home-speaker-photo-wrap.is-loaded
      .speaker-photo {
        opacity: 1;
      }

      #speakerGrid .home-speaker-placeholder {
        position: absolute;
        inset: 0;
        display: grid;
        place-items: center;
        color: #a69b8c;
        font-size: 35px;
        font-weight: 700;
      }

      #speakerGrid
      .home-speaker-photo-wrap.is-loaded
      .home-speaker-placeholder {
        visibility: hidden;
      }

      #speakerGrid.home-plenary-grid .speaker-info {
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: flex-start;
        min-width: 0;
        padding: 24px;
        text-align: left;
      }

      #speakerGrid .speaker-name {
        color: #101f3b;
        font-family: inherit;
        font-size: 22px;
        font-weight: 750;
        line-height: 1.4;
        overflow-wrap: break-word;
        margin: 0 0 10px;
      }

      #speakerGrid .speaker-affiliation {
        color: #465268;
        font-size: 14px;
        line-height: 1.65;
        margin: 0 0 8px;
      }

      #speakerGrid .speaker-country {
        color: #916624;
        font-size: 13px;
        font-weight: 700;
        line-height: 1.5;
        margin: 0;
      }


      /* ================================================
         ADDITIONAL INVITED SPEAKERS ANNOUNCEMENT
      ================================================= */

      #speakers .home-speakers-note {
        margin: 22px 0 0;
        padding: 14px 16px;
        border-left: 3px solid #ddb56b;
        background: #f5f2eb;
        color: #80591e;
        font-size: 14px;
        font-weight: 650;
        line-height: 1.6;
      }


      /* ================================================
         TABLET RESPONSIVE
      ================================================= */

      @media (max-width: 1000px) {

        #speakerGrid.home-plenary-grid .speaker-card {
          display: flex;
          flex-direction: column;
        }

        #speakerGrid .home-speaker-photo-wrap {
          aspect-ratio: 4 / 3.8;
          min-height: 0;
        }

        #speakerGrid.home-plenary-grid .speaker-info {
          flex: 1;
          justify-content: flex-start;
          padding: 19px;
        }

      }


      @media (max-width: 800px) {

        #call-for-abstracts .home-call-layout {
          grid-template-columns: 1fr;
          gap: 25px;
        }

        .home-date-table th,
        .home-date-table td {
          padding: 16px 12px;
        }

      }


      /* ================================================
         MOBILE RESPONSIVE
      ================================================= */

      @media (max-width: 600px) {

        #dates .dates-heading {
          margin-bottom: 18px;
        }

        .home-date-table col:first-child {
          width: 40%;
        }

        .home-date-table col:nth-child(2),
        .home-date-table col:nth-child(3) {
          width: 30%;
        }

        .home-date-table th,
        .home-date-table td {
          padding: 13px 6px;
        }

        .home-date-table thead th {
          font-size: 13px;
          line-height: 1.4;
        }

        .home-date-table tbody th {
          font-size: 12px;
          line-height: 1.5;
        }

        .home-date-table tbody td {
          font-size: 12px;
          line-height: 1.5;
          white-space: normal;
        }

        .home-conference-dates {
          padding: 16px 10px;
          gap: 12px;
        }

        .home-conference-date-value {
          font-size: 18px;
        }

        .home-conference-label {
          font-size: 10px;
        }

        .home-template-card {
          padding: 18px;
        }

        .home-template-title {
          font-size: 16px;
        }

        .home-template-description {
          font-size: 12px;
        }

        .home-call-calendar {
          flex-basis: 76px;
          min-height: 88px;
        }

        .home-call-day {
          font-size: 30px;
        }

        .home-call-opening-label {
          font-size: 15px;
        }

        .home-call-opening-date {
          font-size: 13px;
        }

        #speakerGrid.home-plenary-grid {
          gap: 12px;
        }

        #speakerGrid .home-speaker-photo-wrap {
          aspect-ratio: 4 / 4.5;
        }

        #speakerGrid.home-plenary-grid .speaker-info {
          padding: 15px 12px;
        }

        #speakerGrid .speaker-name {
          font-size: 16px;
          line-height: 1.4;
          margin-bottom: 8px;
        }

        #speakerGrid .speaker-affiliation {
          font-size: 12px;
          line-height: 1.5;
        }

        #speakerGrid .speaker-country {
          font-size: 11px;
          line-height: 1.5;
        }

      }


      @media (max-width: 380px) {

        .home-date-table th,
        .home-date-table td {
          padding: 11px 5px;
          font-size: 11px !important;
        }

        .home-conference-date-value {
          font-size: 17px;
        }

      }


      @media (max-width: 340px) {

        #speakerGrid.home-plenary-grid {
          grid-template-columns: 1fr;
        }

      }


      @media (prefers-reduced-motion: reduce) {

        .home-template-button {
          transition: none;
        }

      }

    `;

    document.head.appendChild(style);

  }


  /* ===================================================
     04. CONFERENCE LOGO
  =================================================== */

  function renderConferenceLogo() {

    const conference = CONFIG.conference || {};

    const logo = getElement("conferenceLogo");

    const logoWrap = document.querySelector(
      ".conference-logo-wrap"
    );

    const fallbackHeading = document.querySelector(
      ".hero-copy h1"
    );

    if (!logo) return;

    function showFallback() {

      logo.hidden = true;

      if (logoWrap) {
        logoWrap.hidden = true;
      }

      if (fallbackHeading) {
        fallbackHeading.hidden = false;
        fallbackHeading.classList.remove("sr-only");
      }

    }

    function showLogo() {

      logo.hidden = false;

      if (logoWrap) {
        logoWrap.hidden = false;
      }

      if (fallbackHeading) {
        fallbackHeading.hidden = false;
        fallbackHeading.classList.add("sr-only");
      }

    }

    const logoURL = safeURL(conference.logo);

    if (
      !featureEnabled("showConferenceLogo") ||
      !logoURL
    ) {

      showFallback();
      return;

    }

    logo.alt = [

      conference.shortName,
      conference.theme,
      conference.themeSubtitle

    ].filter(Boolean).join(" — ");

    logo.addEventListener(
      "load",
      showLogo,
      { once: true }
    );

    logo.addEventListener(
      "error",
      showFallback,
      { once: true }
    );

    logo.loading = "eager";

    if (logo.src !== logoURL) {

      logo.src = logoURL;

    } else if (logo.complete) {

      logo.naturalWidth > 0
        ? showLogo()
        : showFallback();

    }

  }


  /* ===================================================
     05. CONFERENCE INFORMATION
  =================================================== */

  function renderConferenceInformation() {

    const conference = CONFIG.conference || {};
    const venue = CONFIG.venue || {};

    setText(
      "conferenceDate",
      conference.dateLabel || ""
    );

    setText(
      "conferenceDescription",
      conference.description || ""
    );

    setText(
      "conferenceLocation",
      [
        venue.name,
        venue.city,
        venue.country
      ].filter(Boolean).join(", ")
    );

    setText("venueName", venue.name || "");
    setText("venueAddress", venue.address || "");
    setText("destinationName", venue.city || "");

    setText(
      "conferenceTheme",
      conference.theme || ""
    );

    setText(
      "conferenceThemeSubtitle",
      conference.themeSubtitle || ""
    );

    if (conference.shortName && conference.title) {

      document.title =
        conference.shortName + " | " + conference.title;

    }

  }


  /* ===================================================
     06. GOOGLE CALENDAR
  =================================================== */

  function renderGoogleCalendar() {

    const link =
      getElement("calendarLink") ||
      document.querySelector(".calendar-link");

    const calendar = CONFIG.calendar || {};

    if (!link) return;

    if (
      !featureEnabled("showGoogleCalendar") ||
      !calendar.title ||
      !calendar.dates
    ) {

      link.hidden = true;
      return;

    }

    const url = new URL(
      "https://calendar.google.com/calendar/render"
    );

    url.searchParams.set("action", "TEMPLATE");
    url.searchParams.set("text", calendar.title);
    url.searchParams.set("dates", calendar.dates);

    if (calendar.location) {
      url.searchParams.set("location", calendar.location);
    }

    if (calendar.details) {
      url.searchParams.set("details", calendar.details);
    }

    if (calendar.timezone) {
      url.searchParams.set("ctz", calendar.timezone);
    }

    link.href = url.href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";

    link.removeAttribute("download");

    link.hidden = false;

  }


  /* ===================================================
     07. ORIGINAL MATHEMATICAL GRAPHIC

     Preserve the original 38 contour ellipses.
     The animated iteration path remains in index.html.
  =================================================== */

  function renderMathematicalGraphic() {

    const contours = getElement("originalContours");

    const heroVisual = document.querySelector(
      ".hero-visual"
    );

    const enabled = featureEnabled(
      "showMathematicalGraphic"
    );

    if (heroVisual) {
      heroVisual.hidden = !enabled;
    }

    if (!contours || !enabled) return;

    contours.replaceChildren();

    for (let i = 0; i < 38; i++) {

      const ellipse = document.createElementNS(
        SVG_NS,
        "ellipse"
      );

      const cx = 405 + i * 1.9;
      const cy = 320 - i * 0.8;

      const rx = 20 + i * 10;
      const ry = rx * 0.56;

      ellipse.setAttribute("cx", cx);
      ellipse.setAttribute("cy", cy);
      ellipse.setAttribute("rx", rx);
      ellipse.setAttribute("ry", ry);

      ellipse.setAttribute(
        "transform",
        "rotate(-24 405 320)"
      );

      ellipse.setAttribute("fill", "none");

      ellipse.setAttribute(
        "stroke",
        i === 8 ? "#ff5651" : "#ffd34a"
      );

      ellipse.setAttribute(
        "stroke-width",
        i === 8 ? "3" : "1.15"
      );

      ellipse.setAttribute(
        "opacity",
        1 - i * 0.021
      );

      contours.appendChild(ellipse);

    }

  }


  /* ===================================================
     08. IMPORTANT DATES

     FINAL STYLE A
     Activity | Early Bird | Regular

     All dates include the year.
  =================================================== */

  function renderImportantDates() {

    const section = getElement("dates");

    if (!section) return;

    if (!featureEnabled("showImportantDates")) {

      section.hidden = true;
      return;

    }

    section.hidden = false;

    const schedule = CONFIG.schedule || {};
    const settings = DISPLAY.importantDates || {};

    const early = schedule.early;
    const regular = schedule.regular;


    /* Fallback for older configurations */

    if (!early || !regular) {

      const dates = CONFIG.dates || {};

      setText(
        "abstractDeadline",
        dates.abstract || "To be announced"
      );

      setText(
        "acceptanceDeadline",
        dates.acceptance || "To be announced"
      );

      setText(
        "registrationDeadline",
        dates.registration || "To be announced"
      );

      return;

    }


    /* Important Dates heading */

    const heading = section.querySelector(
      ".dates-heading"
    );

    if (heading) {

      const title = createNode(
        "h2",
        "section-title",
        settings.title || "Important Dates"
      );

      title.id = "homeDatesTitle";

      heading.replaceChildren(title);

      if (
        settings.showPeriodLabel !== false &&
        settings.periodLabel
      ) {

        const subtitle = createNode(
          "p",
          "dates-period",
          settings.periodLabel
        );

        heading.appendChild(subtitle);

      }

    }


    /* Replace the previous timeline */

    let panel = getElement("homeDatesTable");

    if (!panel) {

      panel = createNode(
        "div",
        "home-dates-panel"
      );

      panel.id = "homeDatesTable";

      const oldTimeline =
        section.querySelector(".timeline");

      if (oldTimeline) {

        oldTimeline.replaceWith(panel);

      } else {

        const container =
          section.querySelector(".container") ||
          section;

        container.appendChild(panel);

      }

    }

    panel.classList.add("home-dates-panel");
    panel.replaceChildren();


    /* Comparison table */

    const table = createNode(
      "table",
      "home-date-table"
    );

    table.setAttribute(
      "aria-label",
      "Conference important dates by registration period"
    );

    const colgroup = createNode("colgroup");

    colgroup.append(

      createNode("col"),
      createNode("col"),
      createNode("col")

    );

    table.appendChild(colgroup);


    /* Table headings */

    const thead = createNode("thead");
    const headerRow = createNode("tr");

    const activityHeading = createNode(
      "th",
      "date-activity-heading",
      "Activity"
    );

    const earlyHeading = createNode(
      "th",
      "date-early-heading",
      settings.earlyLabel ||
      early.label ||
      "Early Bird"
    );

    const regularHeading = createNode(
      "th",
      "date-regular-heading",
      settings.regularLabel ||
      regular.label ||
      "Regular"
    );

    [
      activityHeading,
      earlyHeading,
      regularHeading
    ].forEach(cell => {

      cell.scope = "col";

    });

    headerRow.append(

      activityHeading,
      earlyHeading,
      regularHeading

    );

    thead.appendChild(headerRow);
    table.appendChild(thead);


    /* Date labels from config.js */

    function label(item) {

      return item?.shortLabel ||
             item?.dateLabel ||
             "To be announced";

    }


    /* Registration and abstract submission */

    const rows = [

      {

        title:
          settings.registrationLabel ||
          "Registration & Abstract Submission",

        early:
          label(
            early.abstractSubmission ||
            early.registration
          ),

        regular:
          label(
            regular.abstractSubmission ||
            regular.registration
          )

      },

      {

        title:
          settings.acceptanceLabel ||
          "Acceptance Notification",

        early:
          label(early.acceptance),

        regular:
          label(regular.acceptance)

      }

    ];


    /* Payment periods */

    if (featureEnabled("showPaymentDates")) {

      rows.push({

        title:
          settings.paymentLabel ||
          "Payment Period",

        early:
          label(early.payment),

        regular:
          label(regular.payment)

      });

    }


    /* Render rows */

    const tbody = createNode("tbody");

    rows.forEach(item => {

      const row = createNode("tr");

      const activity = createNode(
        "th",
        "",
        item.title
      );

      activity.scope = "row";

      const earlyDate = createNode(
        "td",
        "",
        item.early
      );

      const regularDate = createNode(
        "td",
        "",
        item.regular
      );

      row.append(
        activity,
        earlyDate,
        regularDate
      );

      tbody.appendChild(row);

    });

    table.appendChild(tbody);
    panel.appendChild(table);


    /* Conference date strip */

    if (settings.showConferenceDates !== false) {

      const conferenceDates = createNode(
        "div",
        "home-conference-dates"
      );

      const icon = createIcon(

        `<rect x="3" y="5"
               width="18" height="16"
               rx="1"/>

         <path d="M7 2v6M17 2v6M3 10h18"/>`,

        30

      );

      const copy = createNode("div");

      const caption = createNode(
        "p",
        "home-conference-label",
        "CONFERENCE DATES"
      );

      const value = createNode(
        "p",
        "home-conference-date-value",
        schedule.conference?.dateLabel ||
        CONFIG.conference?.dateLabel ||
        ""
      );

      copy.append(caption, value);

      conferenceDates.append(icon, copy);

      panel.appendChild(conferenceDates);

    }

  }


  /* ===================================================
     09. CALL FOR ABSTRACTS
  =================================================== */

  function renderCallForAbstracts() {

    const section = getElement("call-for-abstracts");

    if (!section) return;

    if (!featureEnabled("showCallForAbstracts")) {

      section.hidden = true;
      return;

    }

    section.hidden = false;

    const config = CONFIG.callForAbstracts || {};
    const submission = CONFIG.submission || {};
    const settings = DISPLAY.callForAbstracts || {};

    const container =
      section.querySelector(".call-layout") ||
      section.querySelector(".container");

    if (!container) return;

    container.classList.add("home-call-layout");
    container.replaceChildren();


    /* Main content */

    const main = createNode(
      "div",
      "home-call-main"
    );

    const accent = createNode(
      "div",
      "home-call-accent"
    );

    accent.setAttribute("aria-hidden", "true");

    const title = createNode(
      "h2",
      "section-title call-title",
      config.title || "Call for Abstracts"
    );

    const description = createNode(
      "p",
      "call-description",
      config.description ||
      CONFIG.conference?.description ||
      ""
    );

    description.id = "conferenceDescription";

    main.append(accent, title, description);


    /* Submission opening date */

    const openingISO =
      submission.opensOn ||
      config.opensOn;

    const openingDate = openingISO
      ? new Date(openingISO + "T00:00:00Z")
      : null;

    if (
      settings.showOpeningDate !== false &&
      openingDate &&
      !Number.isNaN(openingDate.getTime())
    ) {

      const opening = createNode(
        "div",
        "home-call-opening"
      );

      const calendar = createNode(
        "div",
        "home-call-calendar"
      );

      calendar.setAttribute("aria-hidden", "true");

      const month = createNode(
        "span",
        "home-call-month",
        new Intl.DateTimeFormat("en-GB", {
          month: "long",
          timeZone: "UTC"
        }).format(openingDate)
      );

      const day = createNode(
        "span",
        "home-call-day",
        String(
          openingDate.getUTCDate()
        ).padStart(2, "0")
      );

      const year = createNode(
        "span",
        "home-call-year",
        String(openingDate.getUTCFullYear())
      );

      calendar.append(month, day, year);

      const openingInfo = createNode("div");

      const openingLabel = createNode(
        "p",
        "home-call-opening-label",
        config.openingLabel || "Submission Opens"
      );

      const dateLabel = createNode(
        "p",
        "home-call-opening-date",
        new Intl.DateTimeFormat("en-GB", {
          day: "numeric",
          month: "long",
          year: "numeric",
          timeZone: "UTC"
        }).format(openingDate)
      );

      openingInfo.append(openingLabel, dateLabel);

      opening.append(calendar, openingInfo);

      main.appendChild(opening);

    }


    /* Submission actions */

    const actions = createNode(
      "div",
      "call-actions"
    );

    if (settings.showGuidelinesButton !== false) {

      const guidelines = createPageLink(

        config.guidelinesButtonLabel ||
          "Submission Guidelines",

        "guidelines",

        "submission.html#guidelines",

        "button-navy"

      );

      guidelines.appendChild(createArrow());

      actions.appendChild(guidelines);

    }

    const submit = createPageLink(

      "Submit Abstract",

      "submit",

      "portal/abstracts.html",

      "text-link"

    );

    submit.appendChild(createArrow());

    actions.appendChild(submit);

    main.appendChild(actions);


    /* Right column */

    const side = createNode(
      "div",
      "home-call-side"
    );


    /* Official Abstract Templates */

    const templateURL = safeURL(
      submission.template?.folder ||
      CONFIG.pages?.templates?.href
    );

    if (
      featureEnabled("showAbstractTemplates") &&
      config.showTemplates !== false &&
      settings.showTemplateButton !== false &&
      templateURL
    ) {

      const templateCard = createNode(
        "div",
        "home-template-card"
      );

      const templateMain = createNode(
        "div",
        "home-template-main"
      );

      const iconWrap = createNode(
        "div",
        "home-template-icon"
      );

      iconWrap.appendChild(

        createIcon(

          `<path d="M6 2h8l5 5v15H6z
                   M14 2v6h5
                   M9 13h7M9 17h7"/>`,

          28

        )

      );

      const templateCopy = createNode("div");

      const templateTitle = createNode(
        "h3",
        "home-template-title",
        config.templateTitle ||
        "Official Abstract Templates"
      );

      const templateDescription = createNode(
        "p",
        "home-template-description",
        config.templateDescription ||
        "Prepare your abstract using the official conference template."
      );

      templateCopy.append(

        templateTitle,
        templateDescription

      );

      templateMain.append(

        iconWrap,
        templateCopy

      );

      const templateButton = createNode(
        "a",
        "home-template-button"
      );

      templateButton.href = templateURL;
      templateButton.target = "_blank";
      templateButton.rel = "noopener noreferrer";

      const buttonText = createNode(
        "span",
        "",
        config.templateButtonLabel ||
        "Get Abstract Templates"
      );

      templateButton.append(

        buttonText,
        createArrow()

      );

      templateCard.append(

        templateMain,
        templateButton

      );

      side.appendChild(templateCard);

    }


    /* Conference topics */

    const topics = Array.isArray(CONFIG.topics)
      ? CONFIG.topics.filter(Boolean)
      : [];

    if (topics.length > 0) {

      const topicsSection = createNode("div");

      topicsSection.id = "conference-topics";

      const topicsHeading = createNode(
        "h3",
        "topics-heading",
        "Conference Topics"
      );

      const topicsList = createNode(
        "ul",
        "topics-list"
      );

      topicsList.id = "topicsList";

      topics.forEach(topic => {

        topicsList.appendChild(
          createNode("li", "", topic)
        );

      });

      const topicStatus = createNode(
        "p",
        "topic-status",
        "Further topics will be announced."
      );

      topicStatus.id = "topicStatus";

      topicStatus.hidden =
        CONFIG.topicsConfirmed === true;

      topicsSection.append(

        topicsHeading,
        topicsList,
        topicStatus

      );

      side.appendChild(topicsSection);

    }

    container.append(main, side);

  }


  /* ===================================================
     10. QUICK ACCESS ICONS
  =================================================== */

  const QUICK_ICONS = {

    programme: `

      <rect x="3" y="5"
            width="18" height="16" rx="2"/>

      <path d="M7 2v6M17 2v6M3 10h18
               M7 14h3M14 14h3"/>

    `,

    speakers: `

      <rect x="9" y="2"
            width="6" height="13" rx="3"/>

      <path d="M5 10v2
               a7 7 0 0 0 14 0v-2
               M12 19v3M8 22h8"/>

    `,

    registration: `

      <circle cx="9" cy="7" r="4"/>

      <path d="M2 21v-3
               a7 7 0 0 1 14 0v3
               M19 8v8M15 12h8"/>

    `,

    submission: `

      <path d="M5 2h9l5 5v15H5z
               M14 2v6h5
               M8 13h8M8 17h8"/>

    `,

    committee: `

      <circle cx="9" cy="7" r="3"/>

      <path d="M2 21v-3
               a7 7 0 0 1 14 0v3
               M17 4a3 3 0 0 1 0 6
               M18 14q4 1 4 5v2"/>

    `,

    venue: `

      <path d="M12 22Q4 13 4 9
               a8 8 0 1 1 16 0
               Q20 13 12 22Z"/>

      <circle cx="12" cy="9" r="3"/>

    `

  };


  /* ===================================================
     11. QUICK ACCESS
  =================================================== */

  const QUICK_ACCESS = [

    {
      title: "Programme",
      href: "programme.html",
      page: "programme"
    },

    {
      title: "Conference Speakers",
      href: "speakers.html",
      page: "speakers"
    },

    {
      title: "Registration",
      href: "registration.html",
      page: "registration"
    },

    {
      title: "Call for Abstracts",
      href: "submission.html",
      page: "submission"
    },

    {
      title: "Organizing Committee",
      href: "committee.html",
      page: "committee"
    },

    {
      title: "Venue & Travel",
      href: "venue.html",
      page: "venue"
    }

  ];


  function renderQuickAccess() {

    const grid = getElement("exploreGrid");

    if (!grid) return;

    grid.replaceChildren();

    if (!featureEnabled("showQuickAccess")) {

      setVisible("explore", false);
      return;

    }

    QUICK_ACCESS.forEach(item => {

      const link = createPageLink(

        "",
        item.page,
        item.href,
        "explore-item"

      );

      const icon = createNode(
        "div",
        "explore-icon"
      );

      icon.appendChild(

        createIcon(
          QUICK_ICONS[item.page] || "",
          24
        )

      );

      const bottom = createNode(
        "div",
        "explore-bottom"
      );

      const name = createNode(
        "span",
        "explore-name",
        item.title
      );

      const arrow = createNode(
        "span",
        "explore-arrow"
      );

      arrow.appendChild(createArrow());

      bottom.append(name, arrow);

      link.append(icon, bottom);

      grid.appendChild(link);

    });

    setVisible("explore", true);

  }


  /* ===================================================
     12. SPEAKER PHOTO SOURCES
  =================================================== */

  function getSpeakerPhotoSources(speaker) {

    const sources = [

      speaker.photoLocal,

      speaker.photo,

      ...(Array.isArray(speaker.photoURLs)
        ? speaker.photoURLs
        : [])

    ]

      .filter(Boolean)
      .map(safeURL)
      .filter(Boolean);

    return [...new Set(sources)];

  }


  function createSpeakerPhoto(speaker) {

    const wrapper = createNode(
      "div",
      "home-speaker-photo-wrap"
    );

    const initials = String(speaker.name || "")

      .replace(
        /^(Assoc\.\s*Prof\.\s*Dr\.|Prof\.|Dr\.)\s*/i,
        ""
      )

      .trim()

      .split(/\s+/)

      .filter(Boolean)

      .slice(0, 2)

      .map(word => word.charAt(0))

      .join("")

      .toUpperCase();


    const placeholder = createNode(
      "div",
      "home-speaker-placeholder",
      initials
    );

    placeholder.setAttribute("aria-hidden", "true");

    wrapper.appendChild(placeholder);


    const sources = getSpeakerPhotoSources(speaker);

    if (!sources.length) return wrapper;


    const image = createNode(
      "img",
      "speaker-photo"
    );

    image.alt = speaker.name;
    image.loading = "eager";
    image.decoding = "async";

    let currentSource = 0;


    image.addEventListener("load", () => {

      wrapper.classList.add("is-loaded");

    });


    image.addEventListener("error", () => {

      wrapper.classList.remove("is-loaded");

      currentSource++;

      if (currentSource < sources.length) {

        image.src = sources[currentSource];

      } else {

        image.remove();

      }

    });


    wrapper.appendChild(image);

    image.src = sources[0];

    return wrapper;

  }


  /* ===================================================
     13. PLENARY SPEAKERS

     Display only two Plenary Speakers on Home.
     Additional invited speakers announcement.
  =================================================== */

  function renderSpeakers() {

    const grid = getElement("speakerGrid");

    if (!grid) return;

    grid.replaceChildren();

    const speakers = Array.isArray(CONFIG.speakers)

      ? CONFIG.speakers.filter(
          speaker => speaker && speaker.name
        )

      : [];


    const plenarySpeakers = speakers.filter(

      speaker =>
        String(speaker.type).toLowerCase() === "plenary"

    );


    if (
      !featureEnabled("showInvitedSpeakers") ||
      !featureEnabled("showPlenarySpeakers") ||
      !plenarySpeakers.length
    ) {

      setVisible("speakers", false);

      return;

    }

    grid.classList.add("home-plenary-grid");

    const section = getElement("speakers");

    if (section) {

      const heading = section.querySelector("h2");

      if (heading) {

        heading.textContent = "Plenary Speakers";

      }

      const viewAll = section.querySelector(
        'a[data-page="speakers"], a[href*="speakers.html"]'
      );

      if (viewAll) {

        viewAll.href = siteURL("speakers.html");

        viewAll.replaceChildren(

          document.createTextNode("View All Speakers "),

          createArrow()

        );

      }

    }


    /* Plenary speaker cards */

    plenarySpeakers.slice(0, 2).forEach(speaker => {

      const card = createNode(
        "article",
        "speaker-card"
      );

      const photo = createSpeakerPhoto(speaker);

      const info = createNode(
        "div",
        "speaker-info"
      );

      info.appendChild(

        createNode(
          "h3",
          "speaker-name",
          speaker.name
        )

      );

      if (speaker.affiliation) {

        info.appendChild(

          createNode(
            "p",
            "speaker-affiliation",
            speaker.affiliation
          )

        );

      }

      if (speaker.country) {

        info.appendChild(

          createNode(
            "p",
            "speaker-country",
            speaker.country
          )

        );

      }

      card.append(photo, info);

      grid.appendChild(card);

    });


    /* ================================================
       NEW: ADDITIONAL INVITED SPEAKERS ANNOUNCEMENT
    ================================================= */

    let note = getElement("homeMoreInvitedSpeakers");

    if (!note) {

      note = createNode(
        "p",
        "home-speakers-note"
      );

      note.id = "homeMoreInvitedSpeakers";

      grid.after(note);

    }

    note.textContent =
      "More invited speakers to be announced.";

    note.hidden = grid.children.length === 0;


    setVisible(
      "speakers",
      grid.children.length > 0
    );

  }


  /* ===================================================
     14. LATEST ANNOUNCEMENTS
  =================================================== */

  function renderAnnouncements() {

    const list = getElement("announcementList");

    if (!list) return;

    list.replaceChildren();

    const announcements =

      Array.isArray(CONFIG.announcements)

        ? CONFIG.announcements.filter(
            item => item && item.title
          )

        : [];

    if (
      !featureEnabled("showAnnouncements") ||
      !announcements.length
    ) {

      setVisible("announcements", false);
      return;

    }

    announcements.slice(0, 3).forEach(item => {

      const row = createNode(
        "div",
        "announcement-row"
      );

      const date = createNode(
        "span",
        "announcement-date",
        item.date || ""
      );

      const title = createNode(
        "span",
        "announcement-title",
        item.title
      );

      row.append(date, title);

      const href = safeURL(item.href);

      if (href) {

        const link = createNode(
          "a",
          "announcement-link"
        );

        link.href = href;

        link.setAttribute(
          "aria-label",
          item.title
        );

        link.appendChild(createArrow());

        row.appendChild(link);

      }

      list.appendChild(row);

    });

    setVisible(
      "announcements",
      list.children.length > 0
    );

  }


  /* ===================================================
     15. PUBLICATION OPPORTUNITIES
  =================================================== */

  function renderPublication() {

    const publication = CONFIG.publication || {};

    const description = String(
      publication.description || ""
    );

    const visible =

      featureEnabled("showPublication") &&

      description.trim().length > 0;


    setVisible("publication", visible);

    if (!visible) return;

    setText(
      "publicationDescription",
      description
    );

    const link = getElement("publicationLink");

    const href = safeURL(publication.href);

    if (link) {

      if (href) {

        link.href = href;
        link.hidden = false;

      } else {

        link.hidden = true;

      }

    }

  }


  /* ===================================================
     16. CONFERENCE VENUE
  =================================================== */

  function renderVenue() {

    const venue = CONFIG.venue || {};

    setVisible(
      "venue",
      featureEnabled("showVenue")
    );

    const mapLink =

      getElement("venueMapLink") ||

      document.querySelector(".venue-link");


    const mapURL = safeURL(venue.mapURL);

    if (mapLink) {

      if (mapURL) {

        mapLink.href = mapURL;
        mapLink.target = "_blank";
        mapLink.rel = "noopener noreferrer";
        mapLink.hidden = false;

      } else {

        mapLink.hidden = true;

      }

    }

    const visual = document.querySelector(
      ".venue-visual"
    );

    if (!visual) return;


    const imageSources = [

      venue.destinationImage,

      "assets/images/ayutthaya.jpg",

      venue.hotelImage,

      "assets/images/cavalli.jpg"

    ]

      .filter(Boolean)

      .map(safeURL)

      .filter(Boolean);


    const sources = [...new Set(imageSources)];

    if (!sources.length) return;

    const image = new Image();

    let currentSource = 0;


    image.onload = () => {

      visual.style.backgroundImage =

        `linear-gradient(
          0deg,
          rgba(9,24,46,.75),
          rgba(9,24,46,.05) 80%
        ),

        url(${JSON.stringify(sources[currentSource])})`;

    };


    image.onerror = () => {

      currentSource++;

      if (currentSource < sources.length) {

        image.src = sources[currentSource];

      } else {

        visual.style.backgroundImage =
          "linear-gradient(135deg,#263b53,#102340)";

      }

    };

    image.src = sources[0];

  }


  /* ===================================================
     17. PARTNERS AND SPONSORS
  =================================================== */

  function renderOrganizations({

    sectionId,
    gridId,
    data,
    feature

  }) {

    const grid = getElement(gridId);

    if (!grid) return;

    grid.replaceChildren();

    const organizations = Array.isArray(data)
      ? data
      : [];

    if (
      !featureEnabled(feature) ||
      !organizations.length
    ) {

      setVisible(sectionId, false);
      return;

    }

    organizations.forEach(item => {

      if (!item || !item.name) return;

      const logoURL = safeURL(item.logo);

      if (!logoURL) return;

      const card = createNode(
        "div",
        "partner-logo"
      );

      const image = createNode("img");

      image.alt = item.name;

      image.loading = "lazy";

      image.addEventListener("error", () => {

        card.remove();

        if (!grid.children.length) {

          setVisible(sectionId, false);

        }

      });

      const name = createNode(
        "p",
        "",
        item.name
      );

      const website = safeURL(item.website);

      if (website) {

        const link = createNode("a");

        link.href = website;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        link.setAttribute(
          "aria-label",
          item.name
        );

        link.appendChild(image);

        card.appendChild(link);

      } else {

        card.appendChild(image);

      }

      card.appendChild(name);

      grid.appendChild(card);

      image.src = logoURL;

    });

    setVisible(
      sectionId,
      grid.children.length > 0
    );

  }


  function renderPartners() {

    renderOrganizations({

      sectionId: "partners",

      gridId: "partnerGrid",

      data: CONFIG.partners,

      feature: "showPartners"

    });

  }


  function renderSponsors() {

    renderOrganizations({

      sectionId: "sponsors",

      gridId: "sponsorGrid",

      data: CONFIG.sponsors,

      feature: "showSponsors"

    });

  }


  /* ===================================================
     18. SYNCHRONIZE SHARED PAGE LINKS
  =================================================== */

  function synchronizeHomeLinks() {

    const layout = getLayout();

    if (
      typeof layout.synchronizePageLinks === "function"
    ) {

      layout.synchronizePageLinks();

    }

    if (
      typeof layout.updateActiveNavigation === "function"
    ) {

      layout.updateActiveNavigation();

    }

  }


  /* ===================================================
     19. INITIALIZE HOME PAGE
  =================================================== */

  function initializeHome() {

    installHomeStyles();

    renderConferenceLogo();

    renderConferenceInformation();

    renderGoogleCalendar();

    renderMathematicalGraphic();

    renderImportantDates();

    renderCallForAbstracts();

    renderSpeakers();

    renderQuickAccess();

    renderAnnouncements();

    renderPublication();

    renderVenue();

    renderPartners();

    renderSponsors();

    synchronizeHomeLinks();

  }


  if (document.readyState === "loading") {

    document.addEventListener(

      "DOMContentLoaded",

      initializeHome,

      { once: true }

    );

  } else {

    initializeHome();

  }

})();
