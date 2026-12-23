
/* =====================================================
   ACFPTO 2027
   GLOBAL WEBSITE CONFIGURATION

   Public conference information only.

   Do not store passwords, API secrets,
   payment credentials or participant data here.
===================================================== */

window.ACFPTO_CONFIG = {

  /* ===================================================
     01. CONFERENCE INFORMATION
  =================================================== */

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

    website: "https://acfpto2027.github.io/"

  },


  /* ===================================================
     02. HOST INSTITUTION
  =================================================== */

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


  /* ===================================================
     03. CONFERENCE VENUE
  =================================================== */

  venue: {

    name: "The Cavalli Casa Resort",

    address:
      "139/1-2 Moo 2, Ban Ko, Phra Nakhon Si Ayutthaya 13000, Thailand",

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


  /* ===================================================
     04. GOOGLE CALENDAR

     Conference: 26–28 March 2027

     All-day event uses an exclusive end date.
     Therefore, the calendar end date is 29 March.
  =================================================== */

  calendar: {

    title:
      "ACFPTO 2027 - The 13th Asian Conference on Fixed Point Theory and Optimization",

    dates: "20270326/20270329",

    location:
      "The Cavalli Casa Resort, Ayutthaya, Thailand",

    details:
      "The 13th Asian Conference on Fixed Point Theory and Optimization. Theme: Timeless Foundations, Limitless Frontiers. Hosted by the Department of Mathematics and Statistics, Thammasat University.",

    timezone: "Asia/Bangkok"

  },


  /* ===================================================
     05. IMPORTANT DATES

     Update once officially confirmed.
  =================================================== */

  dates: {

    abstract: "To be announced",

    acceptance: "To be announced",

    registration: "To be announced"

  },


  /* ===================================================
     06. CONFERENCE TOPICS
  =================================================== */

  topics: [

    "Fixed Point Theory",

    "Optimization Theory",

    "Related Mathematical Applications"

  ],

  topicsConfirmed: false,


  /* ===================================================
     07. ABSTRACT SUBMISSION
  =================================================== */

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


  /* ===================================================
     08. REGISTRATION AND FEES
  =================================================== */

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


  /* ===================================================
     09. CONFERENCE SPEAKERS

     type:
       "plenary" or "invited"

     photo:
       Current external image URL for compatibility
       with the existing Home page.

     photoLocal:
       GitHub image path for future local uploads.

     photoURLs:
       Alternative image sources.
  =================================================== */

  speakers: [

    /* -------------------------------------------------
       PLENARY SPEAKER 01
    ------------------------------------------------- */

    {

      id: "PS01",

      type: "plenary",

      name: "Prof. Boris Mordukhovich",

      affiliation:
        "Wayne State University",

      country:
        "United States of America",

      photo:
        "https://borismordukhovich.com/wp-content/plugins/autothumb/image.php?h=438&hash=3bfa7f316106050d57b71aa1ab77eef9&src=%2Fwp-content%2Fuploads%2F2020%2F02%2Fabout-page.jpg&w=408&zc=1",

      photoLocal:
        "assets/images/speakers/boris-mordukhovich.jpg",

      photoURLs: [

        "https://borismordukhovich.com/wp-content/plugins/autothumb/image.php?h=438&hash=3bfa7f316106050d57b71aa1ab77eef9&src=%2Fwp-content%2Fuploads%2F2020%2F02%2Fabout-page.jpg&w=408&zc=1",

        "https://borismordukhovich.com/wp-content/uploads/2020/02/about-page.jpg"

      ],

      website:
        "https://borismordukhovich.com/",

      lectureTitle: "",

      biography: "",

      abstract: ""

    },


    /* -------------------------------------------------
       PLENARY SPEAKER 02
    ------------------------------------------------- */

    {

      id: "PS02",

      type: "plenary",

      name: "Prof. Sompong Dhompongsa",

      affiliation: "",

      country: "Thailand",

      photo:
        "https://farm2.static.flickr.com/1253/1037088218_85d34897b9_m.jpg",

      photoLocal:
        "assets/images/speakers/sompong-dhompongsa.jpg",

      photoURLs: [

        "https://farm2.static.flickr.com/1253/1037088218_85d34897b9_m.jpg",

        "https://careglobalnetwork.com/upload/researcher/sompong.avif"

      ],

      website:
        "https://www.gotoknow.org/posts/117298",

      lectureTitle: "",

      biography: "",

      abstract: ""

    },


    /* -------------------------------------------------
       INVITED SPEAKER 01
    ------------------------------------------------- */

    {

      id: "IS01",

      type: "invited",

      name: "Dr. Nguyễn Văn Dũng",

      affiliation:
        "Dong Thap University",

      country: "Vietnam",

      photo:
        "https://mit.dthu.edu.vn/public/uploads/lecturer_1790496763_322.jpg",

      photoLocal:
        "assets/images/speakers/nguyen-van-dung.jpg",

      photoURLs: [

        "https://mit.dthu.edu.vn/public/uploads/lecturer_1790496763_322.jpg"

      ],

      website:
        "https://scholar.google.com/citations?user=yz0GUAoAAAAJ&hl=en",

      lectureTitle: "",

      biography: "",

      abstract: ""

    },


    /* -------------------------------------------------
       INVITED SPEAKER 02
    ------------------------------------------------- */

    {

      id: "IS02",

      type: "invited",

      name: "Prof. Yeol Je Cho",

      affiliation:
        "Gyeongsang National University",

      country: "South Korea",

      photo:
        "https://optimizecoe.science.cmu.ac.th/img/r/cho-yeol-je-590b74-512.webp",

      photoLocal:
        "assets/images/speakers/yeol-je-cho.jpg",

      photoURLs: [

        "https://optimizecoe.science.cmu.ac.th/img/r/cho-yeol-je-590b74-512.webp"

      ],

      website:
        "https://scholar.google.com/citations?user=TCEaSd4AAAAJ&hl=en",

      lectureTitle: "",

      biography: "",

      abstract: ""

    },


    /* -------------------------------------------------
       INVITED SPEAKER 03
    ------------------------------------------------- */

    {

      id: "IS03",

      type: "invited",

      name: "Dr. Parin Chaipunya",

      affiliation:
        "King Mongkut's University of Technology Thonburi",

      country: "Thailand",

      photo:
        "https://math.kmutt.ac.th/wp-content/uploads/2024/08/Screenshot-2569-01-24-at-10.35.53-PM.png",

      photoLocal:
        "assets/images/speakers/parin-chaipunya.jpg",

      photoURLs: [

        "https://math.kmutt.ac.th/wp-content/uploads/2024/08/Screenshot-2569-01-24-at-10.35.53-PM.png"

      ],

      website:
        "https://math.kmutt.ac.th/ดร-ปรินทร์-ไชยปัญญา/",

      lectureTitle: "",

      biography: "",

      abstract: ""

    },


    /* -------------------------------------------------
       INVITED SPEAKER 04
    ------------------------------------------------- */

    {

      id: "IS04",

      type: "invited",

      name: "Assoc. Prof. Dr. Prasit Cholamjiak",

      affiliation:
        "University of Phayao",

      country: "Thailand",

      photo:
        "https://optimizecoe.science.cmu.ac.th/img/r/prasit-39aba6-640.webp",

      photoLocal:
        "assets/images/speakers/prasit-cholamjiak.jpg",

      photoURLs: [

        "https://optimizecoe.science.cmu.ac.th/img/r/prasit-39aba6-640.webp"

      ],

      website:
        "https://scholar.google.com/citations?user=eIi2fTUAAAAJ&hl=th",

      lectureTitle: "",

      biography: "",

      abstract: ""

    }

  ],


  /* ===================================================
     10. CONFERENCE PROGRAMME

     Add officially confirmed sessions here.
  =================================================== */

  programme: [],


  /* ===================================================
     11. ORGANIZING COMMITTEE
  =================================================== */

  committee: {

    chairs: [],

    scientificCommittee: [],

    organizingCommittee: [],

    internationalAdvisoryCommittee: [],

    secretariat: []

  },


  /* ===================================================
     12. LATEST ANNOUNCEMENTS

     Add newest announcements first.
  =================================================== */

  announcements: [],


  /* ===================================================
     13. PUBLICATION OPPORTUNITIES
  =================================================== */

  publication: {

    description: "",

    href: "",

    journals: [],

    proceedings: []

  },


  /* ===================================================
     14. ORGANIZERS AND PARTNERS
  =================================================== */

  partners: [],


  /* ===================================================
     15. SPONSORS
  =================================================== */

  sponsors: [],


  /* ===================================================
     16. CONTACT INFORMATION
  =================================================== */

  contact: {

    email: "acfpto2027@gmail.com",

    phone: "",

    address:
      "Department of Mathematics and Statistics, Faculty of Science and Technology, Thammasat University, Thailand",

    contactPerson: "",

    facebook: "",

    line: "",

    officeHours: ""

  },


  /* ===================================================
     17. PARTICIPANT PORTAL

     Keep disabled until the backend is ready.
  =================================================== */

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


  /* ===================================================
     18. PAGE AVAILABILITY

     Public pages can be displayed.

     Actual registration, login, abstract submission
     and payment remain disabled.
  =================================================== */

  pages: {

    home: {

      title: "Home",

      href: "index.html",

      ready: true

    },


    about: {

      title: "About the Conference",

      href: "about.html",

      ready: true

    },


    programme: {

      title: "Conference Programme",

      href: "programme.html",

      ready: true

    },


    speakers: {

      title: "Conference Speakers",

      href: "speakers.html",

      ready: true

    },


    committee: {

      title: "Organizing Committee",

      href: "committee.html",

      ready: true

    },


    submission: {

      title: "Call for Abstracts",

      href: "submission.html",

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

      message:
        "Abstract submission is not yet open."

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


    venue: {

      title: "Venue & Travel",

      href: "venue.html",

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

      message:
        "The participant portal is not yet open."

    },


    createAccount: {

      title: "Create an Account",

      href: "portal/register.html",

      ready: false,

      message:
        "Participant account registration is not yet open."

    }

  },


  /* ===================================================
     19. FEATURE SETTINGS
  =================================================== */

  features: {

    showConferenceLogo: true,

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
