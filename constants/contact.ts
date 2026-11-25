import { ValidationRule } from "@/types";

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

export const countryCodes: Record<string, ValidationRule> = {
  Nepal: { dialCode: "977", numLength: 10, numPattern: /^(?:9[78]\d{8}|0?[1-9]\d{6,7})$/ },
  Afghanistan: { dialCode: "93", numLength: 9, numPattern: /^[2-7]\d{8}$/ },
  Albania: { dialCode: "355", numLength: 9, numPattern: /^(?:4[2-9]\d{6}|6[7-9]\d{7})$/ },
  Algeria: { dialCode: "213", numLength: 9, numPattern: /^[5-7]\d{8}$/ },
  Andorra: { dialCode: "376", numLength: 6, numPattern: /^[3-8]\d{5}$/ },
  Angola: { dialCode: "244", numLength: 9, numPattern: /^[29]\d{8}$/ },
  Argentina: { dialCode: "54", numLength: 11, numPattern: /^(?:9?\d{10})$/ },
  Armenia: { dialCode: "374", numLength: 8, numPattern: /^[1-9]\d{7}$/ },
  Australia: { dialCode: "61", numLength: 9, numPattern: /^[23478]\d{8}$/ },
  Austria: { dialCode: "43", numLength: 13, numPattern: /^[1-9]\d{3,12}$/ },
  Azerbaijan: { dialCode: "994", numLength: 9, numPattern: /^[1-9]\d{8}$/ },
  Bahrain: { dialCode: "973", numLength: 8, numPattern: /^[13679]\d{7}$/ },
  Bangladesh: { dialCode: "880", numLength: 10, numPattern: /^1[3-9]\d{8}$/ },
  Barbados: { dialCode: "1246", numLength: 7, numPattern: /^[2-9]\d{6}$/ },
  Belarus: { dialCode: "375", numLength: 9, numPattern: /^[1-9]\d{8}$/ },
  Belgium: { dialCode: "32", numLength: 9, numPattern: /^[1-9]\d{7,8}$/ },
  Belize: { dialCode: "501", numLength: 7, numPattern: /^[2-8]\d{6}$/ },
  Benin: { dialCode: "229", numLength: 8, numPattern: /^[2-9]\d{7}$/ }
};

export const contactInformation = [
  { id: 1, title: "Email", image: "/icons/email.svg", info: "bigriyo@sriyog.com" },
  { id: 2, title: "Phone", image: "/icons/phone.svg", info: "+977 985-2024365" },
  { id: 3, title: "Website", image: "/icons/web.svg", info: "www.bigriyo.app" },
  { id: 4, title: "Location", image: "/icons/location.svg", info: "Kathmandu, Nepal" }
];

export const quickContacts = [
  {
    name: "Pracas",
    designation: "CTO",
    image: "/contact/2.webp",
    email: "pracas@sriyog.com"
  },
  {
    name: "Prekshya",
    designation: "Field Supervisor",
    image: "/contact/3.webp",
    email: "prekshya@sriyog.com"
  },
  {
    name: "Bijay",
    designation: " Business Manager",
    image: "/contact/4.webp",
    email: "bijay@sriyog.com"
  }
];

export const contactCards = [
  { icon: "/icons/support.svg", title: "Training", desc: "Join our classes to sharpen your skills." },
  { icon: "/icons/technician.svg", title: "Workshop", desc: "Hands-in IT workshop & seminar." },
  { icon: "/icons/speaker.svg", title: "Meeting", desc: "Book a Meeting to discuss your needs." },
  { icon: "/icons/rocket.svg", title: "Internship", desc: "Get experiences in real time projects." }
];
