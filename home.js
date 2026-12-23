
/* =====================================================
   ACFPTO 2027
   HOME PAGE CONTROLLER

   Requires:
   - config.js
   - layout.js
   - style.css
   - theme.css

   Theme B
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

    if (!value) {

      return null;

    }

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

    const layout = getLayout();

    wrapper.innerHTML =

      layout.icons?.arrow ||

      `<svg viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            stroke-width="1.8"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true">

         <path d="M4 12h15M13 6l6 6-6 6"></path>

       </svg>`;

    return wrapper.firstElementChild;

  }


  /* ===================================================
     03. CONFERENCE LOGO

     Keep the original Theme B hero.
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


    function showFallback() {

      if (logo) {

        logo.hidden = true;

      }

      if (logoWrap) {

        logoWrap.hidden = true;

      }

      if (fallbackHeading) {

        fallbackHeading.hidden = false;

      }

    }


    if (!logo) {

      return;

    }


    if (
      !featureEnabled("showConferenceLogo") ||
      !conference.logo
    ) {

      showFallback();

      return;

    }


    const logoURL = safeURL(conference.logo);

    if (!logoURL) {

      showFallback();

      return;

    }


    logo.alt = [

      conference.shortName,

      conference.theme,

      conference.themeSubtitle

    ].filter(Boolean).join(" — ");


    function showLogo() {

      logo.hidden = false;

      if (logoWrap) {

        logoWrap.hidden = false;

      }

      if (fallbackHeading) {

        fallbackHeading.hidden = true;

      }

    }


    logo.addEventListener("load", showLogo, {

      once: true

    });


    logo.addEventListener("error", showFallback, {

      once: true

    });


    logo.loading = "eager";


    if (logo.src !== logoURL) {

      logo.src = logoURL;

    } else if (logo.complete) {

      if (logo.naturalWidth > 0) {

        showLogo();

      } else {

        showFallback();

      }

    }

  }


  /* ===================================================
     04. CONFERENCE INFORMATION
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


    const location = [

      venue.name,

      venue.city,

      venue.country

    ].filter(Boolean).join(", ");


    setText(

      "conferenceLocation",

      location

    );


    setText(

      "venueName",

      venue.name || ""

    );


    setText(

      "venueAddress",

      venue.address || ""

    );


    setText(

      "destinationName",

      venue.city || ""

    );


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
     05. GOOGLE CALENDAR

     Opens Google Calendar directly.
     No .ics file download.
  =================================================== */

  function renderGoogleCalendar() {

    const link =

      getElement("calendarLink") ||

      document.querySelector(".calendar-link");


    if (!link) {

      return;

    }


    const calendar = CONFIG.calendar || {};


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


    url.searchParams.set(

      "action",

      "TEMPLATE"

    );


    url.searchParams.set(

      "text",

      calendar.title

    );


    url.searchParams.set(

      "dates",

      calendar.dates

    );


    if (calendar.location) {

      url.searchParams.set(

        "location",

        calendar.location

      );

    }


    if (calendar.details) {

      url.searchParams.set(

        "details",

        calendar.details

      );

    }


    if (calendar.timezone) {

      url.searchParams.set(

        "ctz",

        calendar.timezone

      );

    }


    link.href = url.href;

    link.target = "_blank";

    link.rel = "noopener noreferrer";

    link.removeAttribute("download");

    link.hidden = false;

  }


  /* ===================================================
     06. ORIGINAL MATHEMATICAL GRAPHIC

     Preserve the original 38 contour ellipses.

     The existing iteration path and animations
     in index.html and CSS remain unchanged.
  =================================================== */

  function renderMathematicalGraphic() {

    const contours = getElement("originalContours");


    const heroVisual = document.querySelector(

      ".hero-visual"

    );


    if (heroVisual) {

      heroVisual.hidden =

        !featureEnabled("showMathematicalGraphic");

    }


    if (

      !contours ||

      !featureEnabled("showMathematicalGraphic")

    ) {

      return;

    }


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


      ellipse.setAttribute(

        "fill",

        "none"

      );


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
     07. IMPORTANT DATES
  =================================================== */

  function renderImportantDates() {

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


    setVisible(

      "dates",

      featureEnabled("showImportantDates")

    );

  }


  /* ===================================================
     08. CALL FOR ABSTRACTS
  =================================================== */

  function renderCallForAbstracts() {

    setVisible(

      "call-for-abstracts",

      featureEnabled("showCallForAbstracts")

    );


    const topicsList = getElement("topicsList");


    if (!topicsList) {

      return;

    }


    const topics = Array.isArray(CONFIG.topics)

      ? CONFIG.topics.filter(Boolean)

      : [];


    topicsList.replaceChildren();


    topics.forEach(topic => {

      const item = createNode(

        "li",

        "",

        topic

      );


      topicsList.appendChild(item);

    });


    setVisible(

      "topicStatus",

      CONFIG.topicsConfirmed !== true

    );


    setVisible(

      "conference-topics",

      topics.length > 0

    );


    const submission = CONFIG.submission || {};

    const registration = CONFIG.registration || {};


    const submissionStatus = getElement(

      "submissionStatus"

    );


    if (submissionStatus) {

      submissionStatus.textContent =

        submission.isOpen

          ? "Abstract Submission Open"

          : "Opening Soon";

    }


    const registrationStatus = getElement(

      "registrationStatus"

    );


    if (registrationStatus) {

      registrationStatus.textContent =

        registration.isOpen

          ? "Registration Open"

          : "Opening Soon";

    }

  }


  /* ===================================================
     09. QUICK ACCESS ICONS
  =================================================== */

  const QUICK_ICONS = {

    programme: `

      <rect x="3" y="5"
            width="18"
            height="16"
            rx="2"/>

      <path d="M7 2v6M17 2v6M3 10h18
               M7 14h3M14 14h3"/>

    `,


    speakers: `

      <rect x="9" y="2"
            width="6"
            height="13"
            rx="3"/>

      <path d="M5 10v2
               a7 7 0 0 0 14 0v-2
               M12 19v3
               M8 22h8"/>

    `,


    registration: `

      <circle cx="9" cy="7"
              r="4"/>

      <path d="M2 21v-3
               a7 7 0 0 1 14 0v3
               M19 8v8
               M15 12h8"/>

    `,


    submission: `

      <path d="M5 2h9l5 5v15H5z
               M14 2v6h5
               M8 13h8
               M8 17h8"/>

    `,


    committee: `

      <circle cx="9" cy="7"
              r="3"/>

      <path d="M2 21v-3
               a7 7 0 0 1 14 0v3
               M17 4a3 3 0 0 1 0 6
               M18 14q4 1 4 5v2"/>

    `,


    venue: `

      <path d="M12 22Q4 13 4 9
               a8 8 0 1 1 16 0
               Q20 13 12 22Z"/>

      <circle cx="12" cy="9"
              r="3"/>

    `

  };


  /* ===================================================
     10. QUICK ACCESS CONFIGURATION
  =================================================== */

  const QUICK_ACCESS = [

    {

      title: "Programme",

      href: "programme.html",

      page: "programme",

      icon: "programme"

    },


    {

      title: "Conference Speakers",

      href: "speakers.html",

      page: "speakers",

      icon: "speakers"

    },


    {

      title: "Registration",

      href: "registration.html",

      page: "registration",

      icon: "registration"

    },


    {

      title: "Call for Abstracts",

      href: "submission.html",

      page: "submission",

      icon: "submission"

    },


    {

      title: "Organizing Committee",

      href: "committee.html",

      page: "committee",

      icon: "committee"

    },


    {

      title: "Venue & Travel",

      href: "venue.html",

      page: "venue",

      icon: "venue"

    }

  ];


  /* ===================================================
     11. RENDER QUICK ACCESS
  =================================================== */

  function renderQuickAccess() {

    const grid = getElement("exploreGrid");


    if (!grid) {

      return;

    }


    grid.replaceChildren();


    if (!featureEnabled("showQuickAccess")) {

      setVisible("explore", false);

      return;

    }


    QUICK_ACCESS.forEach(item => {

      const link = createNode(

        "a",

        "explore-item"

      );


      link.href = siteURL(

        CONFIG.pages?.[item.page]?.href ||

        item.href

      );


      link.dataset.page = item.page;


      const icon = createNode(

        "div",

        "explore-icon"

      );


      icon.innerHTML = `

        <svg viewBox="0 0 24 24"
             aria-hidden="true">

          ${QUICK_ICONS[item.icon] || ""}

        </svg>

      `;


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
     12. HOME SPEAKER STYLES

     Two featured plenary speakers only.
     Scoped to the Home speaker grid.
  =================================================== */

  function installSpeakerStyles() {

    if (getElement("homeSpeakerStyles")) {

      return;

    }


    const style = document.createElement("style");

    style.id = "homeSpeakerStyles";


    style.textContent = `

      #speakerGrid.home-plenary-grid {

        display: grid;

        grid-template-columns:
          repeat(2, minmax(0, 1fr));

        gap: 24px;

        width: 100%;

      }


      #speakerGrid.home-plenary-grid
      .speaker-card {

        display: grid;

        grid-template-columns:
          42% minmax(0, 1fr);

        min-width: 0;

        background: #ffffff;

        border: 1px solid #e2ddd3;

        border-top: 3px solid #ddb56b;

        border-radius: 0;

        overflow: hidden;

      }


      #speakerGrid
      .home-speaker-photo-wrap {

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


      #speakerGrid
      .home-speaker-placeholder {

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


      #speakerGrid.home-plenary-grid
      .speaker-info {

        display: flex;

        flex-direction: column;

        justify-content: center;

        align-items: flex-start;

        min-width: 0;

        padding: 24px;

        text-align: left;

      }


      #speakerGrid
      .speaker-name {

        color: #101f3b;

        font-family: inherit;

        font-size: 22px;

        font-weight: 750;

        line-height: 1.4;

        overflow-wrap: break-word;

        margin: 0 0 10px;

      }


      #speakerGrid
      .speaker-affiliation {

        color: #465268;

        font-size: 14px;

        line-height: 1.65;

        margin: 0 0 8px;

      }


      #speakerGrid
      .speaker-country {

        color: #916624;

        font-size: 13px;

        font-weight: 700;

        line-height: 1.5;

        margin: 0;

      }


      @media (max-width: 1000px) {

        #speakerGrid.home-plenary-grid
        .speaker-card {

          display: flex;

          flex-direction: column;

        }


        #speakerGrid
        .home-speaker-photo-wrap {

          aspect-ratio: 4 / 3.8;

          min-height: 0;

        }


        #speakerGrid.home-plenary-grid
        .speaker-info {

          flex: 1;

          justify-content: flex-start;

          padding: 19px;

        }

      }


      @media (max-width: 600px) {

        #speakerGrid.home-plenary-grid {

          gap: 12px;

        }


        #speakerGrid
        .home-speaker-photo-wrap {

          aspect-ratio: 4 / 4.5;

        }


        #speakerGrid.home-plenary-grid
        .speaker-info {

          padding: 15px 12px;

        }


        #speakerGrid
        .speaker-name {

          font-size: 16px;

          line-height: 1.4;

          margin-bottom: 8px;

        }


        #speakerGrid
        .speaker-affiliation {

          font-size: 12px;

          line-height: 1.5;

        }


        #speakerGrid
        .speaker-country {

          font-size: 11px;

          line-height: 1.5;

        }

      }


      @media (max-width: 340px) {

        #speakerGrid.home-plenary-grid {

          grid-template-columns: 1fr;

        }

      }

    `;


    document.head.appendChild(style);

  }


  /* ===================================================
     13. LOAD SPEAKER PHOTOS

     Priority:
     1. Local GitHub image
     2. Configured image URL
     3. Alternative image sources
     4. Placeholder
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


    const words = String(speaker.name || "")

      .replace(

        /^(Assoc\.\s*Prof\.\s*Dr\.|Prof\.|Dr\.)\s*/i,

        ""

      )

      .trim()

      .split(/\s+/);

    
    const initials = words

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


    placeholder.setAttribute(

      "aria-hidden",

      "true"

    );


    wrapper.appendChild(placeholder);


    const sources = getSpeakerPhotoSources(speaker);


    if (!sources.length) {

      return wrapper;

    }


    const image = createNode(

      "img",

      "speaker-photo"

    );


    image.alt = speaker.name;

    image.loading = "eager";

    image.decoding = "async";


    let currentSource = 0;


    image.addEventListener("load", function () {

      wrapper.classList.add("is-loaded");

    });


    image.addEventListener("error", function () {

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
     14. FEATURED PLENARY SPEAKERS

     Show only plenary speakers on Home.
     Full list remains on speakers.html.
  =================================================== */

  function renderSpeakers() {

    const grid = getElement("speakerGrid");


    if (!grid) {

      return;

    }


    grid.replaceChildren();


    const allSpeakers = Array.isArray(CONFIG.speakers)

      ? CONFIG.speakers.filter(

          item => item && item.name

        )

      : [];


    const plenarySpeakers = allSpeakers.filter(

      speaker =>

        String(speaker.type).toLowerCase() === "plenary"

    );


    if (

      !featureEnabled("showInvitedSpeakers") ||

      FEATURE_DISABLED_PLENARY() ||

      plenarySpeakers.length === 0

    ) {

      setVisible("speakers", false);

      return;

    }


    installSpeakerStyles();


    grid.classList.add("home-plenary-grid");


    const speakerSection = getElement("speakers");


    if (speakerSection) {

      const heading = speakerSection.querySelector("h2");


      if (heading) {

        heading.textContent = "Plenary Speakers";

      }


      const viewAll = speakerSection.querySelector(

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


    /* Show a maximum of two plenary speakers. */

    plenarySpeakers.slice(0, 2).forEach(speaker => {

      const card = createNode(

        "article",

        "speaker-card"

      );


      card.appendChild(

        createSpeakerPhoto(speaker)

      );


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


      card.appendChild(info);

      grid.appendChild(card);

    });


    setVisible(

      "speakers",

      grid.children.length > 0

    );

  }


  function FEATURE_DISABLED_PLENARY() {

    return FEATURES.showPlenarySpeakers === false;

  }


  /* ===================================================
     15. LATEST ANNOUNCEMENTS
  =================================================== */

  function renderAnnouncements() {

    const list = getElement("announcementList");


    if (!list) {

      return;

    }


    list.replaceChildren();


    const announcements =

      Array.isArray(CONFIG.announcements)

        ? CONFIG.announcements.filter(

            item => item && item.title

          )

        : [];


    if (

      !featureEnabled("showAnnouncements") ||

      announcements.length === 0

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
     16. PUBLICATION OPPORTUNITIES
  =================================================== */

  function renderPublication() {

    const information = CONFIG.publication || {};


    const description = String(

      information.description || ""

    );


    const shouldShow =

      featureEnabled("showPublication") &&

      description.trim().length > 0;


    setVisible(

      "publication",

      shouldShow

    );


    if (!shouldShow) {

      return;

    }


    setText(

      "publicationDescription",

      description

    );


    const link = getElement("publicationLink");


    const href = safeURL(information.href);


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
     17. VENUE AND DESTINATION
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


    if (!visual) {

      return;

    }


    const imageSources = [

      venue.destinationImage,

      "assets/images/ayutthaya.jpg",

      "assets/images/ayutthaya.png",

      venue.hotelImage

    ]

      .filter(Boolean)

      .map(safeURL)

      .filter(Boolean);


    const sources = [...new Set(imageSources)];


    if (!sources.length) {

      return;

    }


    const image = new Image();


    let currentSource = 0;


    image.onload = function () {

      visual.style.backgroundImage =

        `linear-gradient(

          0deg,

          rgba(9,24,46,.75),

          rgba(9,24,46,.05) 80%

        ),

        url(${JSON.stringify(sources[currentSource])})`;

    };


    image.onerror = function () {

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
     18. ORGANIZERS, PARTNERS AND SPONSORS
  =================================================== */

  function renderOrganizations({

    sectionId,

    gridId,

    data,

    feature

  }) {

    const grid = getElement(gridId);


    if (!grid) {

      return;

    }


    grid.replaceChildren();


    const organizations = Array.isArray(data)

      ? data

      : [];


    if (

      !featureEnabled(feature) ||

      organizations.length === 0

    ) {

      setVisible(sectionId, false);

      return;

    }


    organizations.forEach(item => {

      if (!item || !item.name) {

        return;

      }


      const logoURL = safeURL(item.logo);


      if (!logoURL) {

        return;

      }


      const card = createNode(

        "div",

        "partner-logo"

      );


      const image = createNode("img");


      image.alt = item.name;

      image.loading = "eager";


      image.addEventListener("error", function () {

        card.remove();


        if (grid.children.length === 0) {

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
     19. SYNCHRONIZE HOME LINKS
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
     20. INITIALIZE HOME PAGE
  =================================================== */

  function initializeHome() {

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
