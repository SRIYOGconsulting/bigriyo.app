export const countries = [
  "Nepal (+977)",
  "Afghanistan (+93)",
  "Albania (+355)",
  "Algeria (+213)",
  "Andorra (+376)",
  "Angola (+244)",
  "Argentina (+54)",
  "Armenia (+374)",
  "Australia (+61)",
  "Austria (+43)",
  "Azerbaijan (+994)",
  "Bahrain (+973)",
  "Bangladesh (+880)",
  "Barbados (+1-246)",
  "Belarus (+375)",
  "Belgium (+32)",
  "Belize (+501)",
  "Benin (+229)"
] as const;

export const contactInformation = [
  { id: 1, title: "Email", href: "mailto:bigriyo@sriyog.com", image: "/icons/email.svg", info: "bigriyo@sriyog.com" },
  { id: 3, title: "Website", href: "https://sriyog.com", image: "/icons/web.svg", info: "www.sriyog.com" },
  { id: 2, title: "Phone", href: "tel:+9779852024365", image: "/icons/phone.svg", info: "+977 985-2024365" },
  { id: 4, title: "Location", href: "/location", image: "/icons/location.svg", info: "Kathmandu, Nepal" }
];

export const quickContacts = [
  {
    name: "Prakash",
    designation: "Chief Technology Officer",
    image: "/contact/2.webp",
    email: "pracas@sriyog.com",
    phone: "+9779852024365"
  },
  {
    name: "Prekshya",
    designation: "Field Operations Manager",
    image: "/contact/3.webp",
    email: "prekshya@sriyog.com",
    phone: "+9779852024365"
  },
  {
    name: "Binayak",
    designation: "Senior Business Manager",
    image: "/contact/4.webp",
    email: "binayak@sriyog.com",
    phone: "+9779852024365"
  }
];

export const contactCards = [
  { icon: "/icons/support.svg", title: "Training", desc: "Join our classes to sharpen your skills." },
  { icon: "/icons/technician.svg", title: "Workshop", desc: "Hands-in IT workshop & seminar." },
  { icon: "/icons/speaker.svg", title: "Meeting", desc: "Book a Meeting to discuss your needs." },
  { icon: "/icons/rocket.svg", title: "Internship", desc: "Get experiences in real time projects." }
];
