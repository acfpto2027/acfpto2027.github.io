/* =========================================
   ACFPTO 2027
   GLOBAL WEBSITE CONFIGURATION

   Public conference information only.
   Do not store passwords or API secrets here.
========================================= */

window.ACFPTO_CONFIG = {


  /* =======================================
     01. CONFERENCE INFORMATION
  ======================================== */

  conference: {

    acronym: "ACFPTO",

    year: 2027,

    edition: "13th",

    shortName: "ACFPTO 2027",

    fullName:
      "The 13th Asian Conference on Fixed Point Theory and Optimization",

    title: "Fixed Point Theory and Optimization",

    description:
      "ACFPTO 2027 welcomes researchers, academics and graduate students working in fixed point theory, optimization and related applications.",

    dateLabel: "25–27 March 2027",

    startDate: "2027-03-25",

    endDate: "2027-03-27",

    timezone: "Asia/Bangkok",

    city: "Ayutthaya",

    country: "Thailand",

    website: "https://acfpto2027.github.io/"

  },


  /* =======================================
     02. HOST INSTITUTION
  ======================================== */

  host: {

    department:
      "Department of Mathematics and Statistics",

    faculty:
      "Faculty of Science and Technology",

    university:
      "Thammasat University",

    country: "Thailand",

    departmentWebsite: "",

    universityWebsite: "",

    departmentLogo: "",

    facultyLogo: "",

    universityLogo: ""

  },


  /* =======================================
     03. CONFERENCE VENUE
  ======================================== */

  venue: {

    name: "The Cavalli Casa Resort",

    address: "Phra Nakhon Si Ayutthaya, Thailand",

    postalCode: "13000",

    city: "Ayutthaya",

    country: "Thailand",

    hotelWebsite: "",

    mapURL:
      "https://www.google.com/maps/search/?api=1&query=The+Cavalli+Casa+Resort+Ayutthaya+Thailand",

    destinationImage:
      "assets/images/ayutthaya.jpg",

    hotelImage: "",

    accommodation: [],

    transportation: []

  },


  /* =======================================
     04. GOOGLE CALENDAR

     All-day event:
     25–27 March 2027

     Google Calendar uses an exclusive
     ending date, so the end is 28 March.
  ======================================== */

  calendar: {

    title:
      "ACFPTO 2027 - The 13th Asian Conference on Fixed Point Theory and Optimization",

    dates: "20270325/20270328",

    location:
      "The Cavalli Casa Resort, Ayutthaya, Thailand",

    details:
      "The 13th Asian Conference on Fixed Point Theory and Optimization, hosted by the Department of Mathematics and Statistics, Thammasat University.",

    timezone: "Asia/Bangkok"

  },


  /* =======================================
     05. IMPORTANT DATES

     Update when officially confirmed.
  ======================================== */

  dates: {

    abstract: "To be announced",

    acceptance: "To be announced",

    registration: "To be announced"

  },


  /* =======================================
     06. CONFERENCE TOPICS
  ======================================== */

  topics: [

    "Fixed Point Theory",

    "Optimization Theory",

    "Related Mathematical Applications"

  ],

  topicsConfirmed: false,


  /* =======================================
     07. ABSTRACT SUBMISSION
  ======================================== */

  submission: {

    isOpen: false,

    opensOn: "",

    deadline: "",

    acceptanceDate: "",

    requirements: [],

    wordLimit: null,

    language: "",

    presentationTypes: [],

    template: {

      word: "",

      latex: "",

      pdf: ""

    },

    guidelinesURL: "",

    submissionURL: ""

  },


  /* =======================================
     08. REGISTRATION
  ======================================== */

  registration: {

    isOpen: false,

    opensOn: "",

    earlyBirdDeadline: "",

    regularDeadline: "",

    currency: "THB",

    categories: [],

    feesInclude: [],

    paymentMethods: [],

    refundPolicy: "",

    registrationURL: ""

  },


  /* =======================================
     09. INVITED SPEAKERS

     Add confirmed speakers only.

     Example:

     {
       name: "Professor Name",
       affiliation: "University Name",
       country: "Country",
       photo: "assets/images/speakers/name.jpg",
       lectureTitle: "",
       biography: "",
       abstract: ""
     }
  ======================================== */

  speakers: [],


  /* =======================================
     10. CONFERENCE PROGRAMME

     Add confirmed sessions only.

     Example:

     {
       date: "2027-03-25",
       startTime: "09:00",
       endTime: "09:30",
       title: "Opening Ceremony",
       speaker: "",
       location: "",
       type: "ceremony"
     }
  ======================================== */

  programme: [],


  /* =======================================
     11. ORGANIZING COMMITTEE
  ======================================== */

  committee: {

    chairs: [],

    scientificCommittee: [],

    organizingCommittee: [],

    internationalAdvisoryCommittee: [],

    secretariat: []

  },


  /* =======================================
     12. LATEST ANNOUNCEMENTS

     Add newest announcements first.

     Example:

     {
       date: "10 January 2027",
       title: "Abstract submission is now open",
       description: "",
       href: "submission.html"
     }
  ======================================== */

  announcements: [],


  /* =======================================
     13. PUBLICATION OPPORTUNITIES

     Enable only after confirmation
     from the conference organizers.
  ======================================== */

  publication: {

    description: "",

    href: "",

    journals: [],

    proceedings: []

  },


  /* =======================================
     14. ORGANIZERS AND PARTNERS

     Example:

     {
       name: "Organization Name",
       logo: "assets/images/partners/logo.png",
       website: ""
     }
  ======================================== */

  partners: [],


  /* =======================================
     15. SPONSORS
  ======================================== */

  sponsors: [],


  /* =======================================
     16. CONTACT INFORMATION
  ======================================== */

  contact: {

    email: "",

    phone: "",

    address: "",

    contactPerson: "",

    facebook: "",

    line: "",

    officeHours: ""

  },


  /* =======================================
     17. PARTICIPANT PORTAL

     Public configuration only.

     Authentication must be handled
     by a secure backend.
  ======================================== */

  portal: {

    enabled: false,

    registrationEnabled: false,

    abstractSubmissionEnabled: false,

    paymentEnabled: false,

    loginURL: "portal/login.html",

    registerURL: "portal/register.html",

    dashboardURL: "portal/dashboard.html",

    abstractURL: "portal/abstracts.html",

    profileURL: "portal/profile.html",

    paymentURL: "portal/payment.html"

  },


  /* =======================================
     18. PAGE AVAILABILITY

     Change ready to true only when the
     relevant page has been completed
     and published.

     layout.js reads these settings.
  ======================================== */

  pages: {

    about: {

      title: "About ACFPTO",

      href: "about.html",

      ready: false

    },


    programme: {

      title: "Conference Programme",

      href: "programme.html",

      ready: false

    },


    speakers: {

      title: "Invited Speakers",

      href: "speakers.html",

      ready: false

    },


    committee: {

      title: "Organizing Committee",

      href: "committee.html",

      ready: false

    },


    guidelines: {

      title: "Submission Guidelines",

      href: "submission.html#guidelines",

      ready: false

    },


    submit: {

      title: "Abstract Submission",

      href: "portal/abstracts.html",

      ready: false,

      message: "Abstract submission is not yet open."

    },


    fees: {

      title: "Registration Fees",

      href: "registration.html#fees",

      ready: false

    },


    registration: {

      title: "Registration",

      href: "registration.html",

      ready: false

    },


    accommodation: {

      title: "Accommodation",

      href: "venue.html#accommodation",

      ready: false

    },


    transportation: {

      title: "Transportation",

      href: "venue.html#transportation",

      ready: false

    },


    contact: {

      title: "Contact",

      href: "contact.html",

      ready: false

    },


    login: {

      title: "Participant Portal",

      href: "portal/login.html",

      ready: false,

      message: "The participant portal is not yet open."

    },


    createAccount: {

      title: "Create an Account",

      href: "portal/register.html",

      ready: false,

      message: "Participant account registration is not yet open."

    }

  },


  /* =======================================
     19. FEATURE SETTINGS
  ======================================== */

  features: {

    showGoogleCalendar: true,

    showMathematicalGraphic: true,

    showImportantDates: true,

    showCallForAbstracts: true,

    showInvitedSpeakers: true,

    showQuickAccess: true,

    showAnnouncements: true,

    showPublication: true,

    showVenue: true,

    showPartners: true,

    showSponsors: true

  }

};
