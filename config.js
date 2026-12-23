
/* =========================================
   ACFPTO 2027
   GLOBAL WEBSITE CONFIGURATION
========================================= */

window.ACFPTO_CONFIG = {

  /* 01. CONFERENCE INFORMATION */

  conference: {
    acronym: "ACFPTO",
    year: 2027,
    edition: "13th",

    shortName: "ACFPTO 2027",

    fullName:
      "The 13th Asian Conference on Fixed Point Theory and Optimization",

    title:
      "Fixed Point Theory and Optimization",

    theme:
      "Timeless Foundations, Limitless Frontiers",

    themeSubtitle:
      "Advancing Fixed Point Theory and Optimization for a Changing World",

    description:
      "ACFPTO 2027 welcomes researchers, academics and graduate students working in fixed point theory, optimization and related applications.",

    logo:
      "assets/images/logos/acfpto2027-logo-dark.png",

    dateLabel: "26–28 March 2027",

    startDate: "2027-03-26",
    endDate: "2027-03-28",

    timezone: "Asia/Bangkok",

    city: "Ayutthaya",
    country: "Thailand",

    website:
      "https://acfpto2027.github.io/"
  },


  /* 02. HOST INSTITUTION */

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

    departmentLogo:
      "assets/images/logos/department-logo.png",

    facultyLogo: "",

    universityLogo:
      "assets/images/logos/tu-logo.png"
  },


  /* 03. CONFERENCE VENUE */

  venue: {
    name:
      "The Cavalli Casa Resort",

    address:
      "Phra Nakhon Si Ayutthaya, Thailand",

    postalCode: "13000",

    city: "Ayutthaya",
    country: "Thailand",

    hotelWebsite: "",

    mapURL:
      "https://www.google.com/maps/search/?api=1&query=The+Cavalli+Casa+Resort+Ayutthaya+Thailand",

    destinationImage:
      "assets/images/ayutthaya.jpg",

    hotelImage:
      "assets/images/cavalli-casa.jpg",

    accommodation: [],
    transportation: []
  },


  /* 04. GOOGLE CALENDAR

     Conference: 26–28 March 2027
     Exclusive ending date: 29 March 2027
  */

  calendar: {
    title:
      "ACFPTO 2027 - The 13th Asian Conference on Fixed Point Theory and Optimization",

    dates:
      "20270326/20270329",

    location:
      "The Cavalli Casa Resort, Ayutthaya, Thailand",

    details:
      "The 13th Asian Conference on Fixed Point Theory and Optimization. Theme: Timeless Foundations, Limitless Frontiers. Advancing Fixed Point Theory and Optimization for a Changing World. Hosted by the Department of Mathematics and Statistics, Thammasat University.",

    timezone: "Asia/Bangkok"
  },


  /* 05. IMPORTANT DATES */

  dates: {
    abstract: "To be announced",
    acceptance: "To be announced",
    registration: "To be announced"
  },


  /* 06. CONFERENCE TOPICS */

  topics: [
    "Fixed Point Theory",
    "Optimization Theory",
    "Related Mathematical Applications"
  ],

  topicsConfirmed: false,


  /* 07. ABSTRACT SUBMISSION */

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


  /* 08. REGISTRATION */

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


  /* 09. INVITED SPEAKERS */

  speakers: [],


  /* 10. CONFERENCE PROGRAMME */

  programme: [],


  /* 11. ORGANIZING COMMITTEE */

  committee: {
    groups: [
      {
        key: "chairs",
        title: "Conference Chairs",
        layout: "leaders",
        members: []
      },
      {
        key: "advisory",
        title: "International Advisory Committee",
        layout: "list",
        members: []
      },
      {
        key: "scientific",
        title: "Scientific Committee",
        layout: "list",
        members: []
      },
      {
        key: "international",
        title: "International Organizing Committee",
        layout: "list",
        members: []
      },
      {
        key: "local",
        title: "Local Organizing Committee",
        layout: "local",
        members: []
      },
      {
        key: "secretariat",
        title: "Conference Secretariat",
        layout: "local",
        members: []
      }
    ]
  },


  /* 12. LATEST ANNOUNCEMENTS */

  announcements: [],


  /* 13. PUBLICATION OPPORTUNITIES */

  publication: {
    description: "",
    href: "",
    journals: [],
    proceedings: []
  },


  /* 14. PARTNERS */

  partners: [],


  /* 15. SPONSORS */

  sponsors: [],


  /* 16. CONTACT INFORMATION */

  contact: {
    email: "",
    phone: "",
    address: "",
    contactPerson: "",
    facebook: "",
    line: "",
    officeHours: ""
  },


  /* 17. PARTICIPANT PORTAL */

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


  /* 18. PAGE AVAILABILITY */

  pages: {

    about: {
      title: "About ACFPTO",
      href: "about.html",
      ready: true
    },

    committee: {
      title: "Organizing Committee",
      href: "committee.html",
      ready: true
    },

    programme: {
      title: "Conference Programme",
      href: "programme.html",
      ready: true
    },

    speakers: {
      title: "Invited Speakers",
      href: "speakers.html",
      ready: true
    },

    guidelines: {
      title: "Submission Guidelines",
      href: "submission.html#guidelines",
      ready: true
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
      ready: true
    },

    registration: {
      title: "Registration",
      href: "registration.html",
      ready: true
    },

    accommodation: {
      title: "Accommodation",
      href: "venue.html#accommodation",
      ready: true
    },

    transportation: {
      title: "Transportation",
      href: "venue.html#transportation",
      ready: true
    },

    contact: {
      title: "Contact",
      href: "contact.html",
      ready: true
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


  /* 19. FEATURE SETTINGS */

  features: {
    showConferenceLogo: true,
    showHostLogos: true,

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
