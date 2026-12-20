/* =========================================
   ACFPTO 2027
   HOME PAGE CONTROLLER

   Requires:
   - config.js
   - layout.js
   - style.css
========================================= */

(() => {

  "use strict";


  /* =======================================
     01. CONFIGURATION
  ======================================== */

  const CONFIG = window.ACFPTO_CONFIG;

  if (!CONFIG) {

    console.error("ACFPTO configuration was not loaded.");

    return;

  }


  const LAYOUT = window.ACFPTO_LAYOUT;

  if (!LAYOUT) {

    console.error("ACFPTO shared layout was not loaded.");

    return;

  }


  const FEATURES = CONFIG.features || {};

  const SVG_NS = "http://www.w3.org/2000/svg";


  /* =======================================
     02. HELPER FUNCTIONS
  ======================================== */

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


  function safeURL(value) {

    if (!value) return null;

    try {

      const url = new URL(

        value,

        LAYOUT.siteURL()

      );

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

    wrapper.innerHTML = LAYOUT.icons.arrow;

    return wrapper.firstElementChild;

  }


  /* =======================================
     03. CONFERENCE INFORMATION
  ======================================== */

  function renderConferenceInformation() {

    const conference = CONFIG.conference || {};

    const venue = CONFIG.venue || {};


    if (conference.dateLabel) {

      setText(

        "conferenceDate",

        conference.dateLabel

      );

    }


    if (conference.description) {

      setText(

        "conferenceDescription",

        conference.description

      );

    }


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

  }


  /* =======================================
     04. GOOGLE CALENDAR
  ======================================== */

  function renderGoogleCalendar() {

    const link =

      getElement("calendarLink") ||

      document.querySelector(".calendar-link");


    if (!link) return;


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

    link.hidden = false;

  }


  /* =======================================
     05. ORIGINAL MATHEMATICAL GRAPHIC

     Original 38 contour ellipses:
     geometry and iteration path preserved.
  ======================================== */

  function renderMathematicalGraphic() {

    const contours =

      getElement("originalContours");


    const heroVisual =

      document.querySelector(".hero-visual");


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

      const ellipse =

        document.createElementNS(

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


  /* =======================================
     06. IMPORTANT DATES
  ======================================== */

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


  /* =======================================
     07. CALL FOR ABSTRACTS
  ======================================== */

  function renderCallForAbstracts() {

    setVisible(

      "call-for-abstracts",

      featureEnabled("showCallForAbstracts")

    );


    const topicsList = getElement("topicsList");

    if (!topicsList) return;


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

  }


  /* =======================================
     08. QUICK ACCESS ICONS
  ======================================== */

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

      <circle cx="9" cy="7" r="4"/>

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


  /* =======================================
     09. QUICK ACCESS CONFIGURATION
  ======================================== */

  const QUICK_ACCESS = [

    {

      title: "Programme",

      href: "programme.html",

      page: "programme",

      icon: "programme"

    },


    {

      title: "Invited Speakers",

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

      title: "Abstract Submission",

      href: "submission.html",

      page: "guidelines",

      icon: "submission"

    },


    {

      title: "Organizing Committee",

      href: "committee.html",

      page: "committee",

      icon: "committee"

    },


    {

      title: "Venue & Accommodation",

      href: "index.html#venue",

      page: null,

      icon: "venue"

    }

  ];


  /* =======================================
     10. RENDER QUICK ACCESS
  ======================================== */

  function renderQuickAccess() {

    const grid = getElement("exploreGrid");

    if (!grid) return;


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


      link.href = LAYOUT.siteURL(item.href);


      if (item.page) {

        link.dataset.page = item.page;

      }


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


  /* =======================================
     11. INVITED SPEAKERS
  ======================================== */

  function renderSpeakers() {

    const grid = getElement("speakerGrid");

    if (!grid) return;


    grid.replaceChildren();


    const speakers = Array.isArray(CONFIG.speakers)

      ? CONFIG.speakers.filter(item => item.name)

      : [];


    if (

      !featureEnabled("showInvitedSpeakers") ||

      speakers.length === 0

    ) {

      setVisible("speakers", false);

      return;

    }


    speakers.slice(0, 3).forEach(speaker => {

      const card = createNode(

        "article",

        "speaker-card"

      );


      const photoURL = safeURL(speaker.photo);


      if (photoURL) {

        const image = createNode(

          "img",

          "speaker-photo"

        );


        image.src = photoURL;

        image.alt = speaker.name;

        image.loading = "lazy";


        image.addEventListener("error", () => {

          image.remove();

        });


        card.appendChild(image);

      }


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


  /* =======================================
     12. LATEST ANNOUNCEMENTS
  ======================================== */

  function renderAnnouncements() {

    const list = getElement("announcementList");

    if (!list) return;


    list.replaceChildren();


    const announcements =

      Array.isArray(CONFIG.announcements)

        ? CONFIG.announcements.filter(item => item.title)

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


  /* =======================================
     13. PUBLICATION OPPORTUNITIES
  ======================================== */

  function renderPublication() {

    const information =

      CONFIG.publication || {};


    const description =

      information.description || "";


    const shouldShow =

      featureEnabled("showPublication") &&

      description.trim().length > 0;


    setVisible(

      "publication",

      shouldShow

    );


    if (!shouldShow) return;


    setText(

      "publicationDescription",

      description

    );


    const link =

      getElement("publicationLink");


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


  /* =======================================
     14. VENUE & DESTINATION
  ======================================== */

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


    const visual =

      document.querySelector(".venue-visual");


    const imageURL =

      safeURL(venue.destinationImage);


    if (visual && imageURL) {

      const image = new Image();


      image.onload = () => {

        visual.style.backgroundImage =

          `linear-gradient(
             0deg,
             rgba(9,24,46,.75),
             rgba(9,24,46,.05) 80%
           ),
           url(${JSON.stringify(imageURL)})`;

      };


      image.onerror = () => {

        visual.style.backgroundImage =

          "linear-gradient(135deg,#263b53,#102340)";

      };


      image.src = imageURL;

    }

  }


  /* =======================================
     15. ORGANIZERS, PARTNERS & SPONSORS
  ======================================== */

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

      organizations.length === 0

    ) {

      setVisible(sectionId, false);

      return;

    }


    organizations.forEach(item => {

      const logoURL = safeURL(item.logo);

      if (!item.name || !logoURL) return;


      const card = createNode(

        "div",

        "partner-logo"

      );


      const image = createNode("img");

      image.src = logoURL;

      image.alt = item.name;

      image.loading = "lazy";


      image.addEventListener("error", () => {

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


  /* =======================================
     16. INITIALIZE HOME PAGE
  ======================================== */

  function initializeHome() {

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
