import { Feature } from "@/types";

const heroImageDir = "/home/hero";
const partnerDir = "/home/partners";

export const heroImages = [
  { id: "1", image: `${heroImageDir}/1.webp` },
  { id: "2", image: `${heroImageDir}/2.webp` }
];

export const partners = [
  {
    id: "1",
    name: "Falcon Garden Tools",
    image: `${partnerDir}/1.webp`,
    comment:
      "BIGRIYO helps us ensure our customers always have access to quick, reliable repair and maintenance services for all their gardening tools and machinery."
  },
  {
    id: "2",
    name: "Bio Comp Nepal",
    image: `${partnerDir}/2.webp`,
    comment:
      "Partnering with BIGRIYO allows us to connect with households and businesses that need prompt maintenance and repair support for their composting and waste management systems."
  },
  {
    id: "3",
    name: "Miracle Events",
    image: `${partnerDir}/3.webp`,
    comment:
      "BIGRIYO is our go-to partner for emergency technical repairs and equipment troubleshooting, making sure every event runs without a single glitch."
  },
  {
    id: "4",
    name: "Ghumti Pasal",
    image: `${partnerDir}/4.webp`,
    comment:
      "Working with BIGRIYO gives our retail customers instant access to skilled repair technicians whenever they need assistance with their purchased items."
  }
];

export const features: Feature[] = [
  {
    id: 1,
    icon: "/icons/list.svg",
    title: "Curated Collection",
    description: "All around repairing services at one place."
  },
  {
    id: 2,
    icon: "/icons/technician.svg",
    title: "Expert Professionals",
    description: "All technicians are verified & experienced."
  },
  {
    id: 3,
    icon: "/icons/book.svg",
    title: "Easy Hire & Booking",
    description: "Hire any professional from home with ease."
  },
  {
    id: 4,
    icon: "/icons/support.svg",
    title: "Customer Support",
    description: "Quick & reliable customer support anytime."
  }
];
