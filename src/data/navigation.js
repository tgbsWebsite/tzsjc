export const TOP_BAR_LINKS = [
  { label: "Notice Board", to: "/notice-board" },
  { label: "Academic Calendar", to: "/academic-calendar" },
  { label: "Library", to: "/library" },
];

export const CONTACT_INFO = {
  phone: {
    label: "+91 [Phone Number]",
    href: "tel:",
  },
  email: {
    label: "admissions@[domain]",
    href: "mailto:",
  },
};

export const MAIN_NAV_LINKS = [
  { label: "Home", to: "/" },
  {
    label: "About Us",
    to: "/about",
    children: [
      { label: "About the Institute", to: "/about#institute" },
      { label: "Chairman's Message", to: "/about#chairman-message" },
      { label: "Trustee's Message", to: "/about#trustee-message" },
      { label: "CEO's Message", to: "/about#ceo-message" },
      { label: "CFO's Message", to: "/about#cfo-message" },
      { label: "Principal's Message", to: "/about#principal-message" },
      { label: "Vice Principal's Message", to: "/about#vice-principal-message" },
      { label: "Infrastructure", to: "/about#infrastructure" },
      { label: "Organogram", to: "/about#organogram" },
    ],
  },
  {
    label: "Admission",
    to: "/admission",
    children: [
      { label: "Admission Notification", to: "/admission#notification", highlight: true },
      { label: "Admission Enquiry 2027-28", to: "/admission#enquiry", highlight: true },
      { label: "Science", to: "/admission#science" },
      { label: "Commerce", to: "/admission#commerce" },
      { label: "Arts", to: "/admission#arts" },
      { label: "Admission Guidelines", to: "/admission#guidelines" },
    ],
  },
  {
    label: "Academic",
    to: "/academic",
    children: [
      { label: "Science", to: "/academic#science" },
      { label: "Commerce", to: "/academic#commerce" },
      { label: "Arts", to: "/academic#arts" },
    ],
  },
  { label: "Faculties", to: "/faculties" },
  {
    label: "Examination",
    to: "/examination",
    children: [
      { label: "About Examination Cell", to: "/examination#cell" },
      { label: "Notifications", to: "/examination#notifications" },
    ],
  },
  {
    label: "Life@TZSJC",
    to: "/life-at-tzsjc",
    children: [
      { label: "About Life@TZSJC", to: "/life-at-tzsjc#about" },
      { label: "Facilities@TZSJC", to: "/facilities" },
    ],
  },
  {
    label: "Contact Us",
    to: "/contact",
    alignRight: true,
    children: [
      { label: "Travel Direction", to: "/contact#travel-direction" },
      { label: "Contact Information", to: "/contact#contact-info" },
    ],
  },
];

// Submenus for TopBar pages (Library & Careers) — ready for dropdowns or page tabs
export const LIBRARY_SUBMENU = [
  { label: "Learning Resource Centre", to: "/library#lrc" },
  { label: "Student Library Membership Form", to: "/library#student-membership" },
  { label: "Faculty/Staff Library Membership Form", to: "/library#faculty-membership" },
  { label: "Digital Library", to: "/library#digital-library" },
];

export const CAREERS_SUBMENU = [
  { label: "About Careers", to: "/careers#about" },
  { label: "Download Faculty Application Form", to: "/careers#application-form" },
];
