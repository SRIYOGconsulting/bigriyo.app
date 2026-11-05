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
      "BIGRIYO connects us directly with home and commercial lawn care specialists who need high-quality gardening tools and equipment maintenance."
  },
  {
    id: "2",
    name: "Bio Comp Nepal",
    image: `${partnerDir}/2.webp`,
    comment:
      "Partnering with BIGRIYO allows us to seamlessly reach eco-conscious households and businesses seeking organic composting solutions and green waste management."
  },
  {
    id: "3",
    name: "Miracle Events",
    image: `${partnerDir}/3.webp`,
    comment:
      "BIGRIYO provides us with reliable, on-demand technicians and venue setup assistance, ensuring our event setups run smoothly every single time."
  },
  {
    id: "4",
    name: "Hardware Pasal",
    image: `${partnerDir}/4.webp`,
    comment:
      "As a hardware supplier, BIGRIYO helps us bridge the gap between our supply store and local repair technicians needing quick, genuine spare parts for emergency fixes."
  }
];

export const features: Feature[] = [
  {
    id: 1,
    icon: "/icons/shield.svg",
    alt: "Trusted Technicians",
    title: "Trusted Technicians",
    description: "All technicians are verified and experienced."
  },
  {
    id: 2,
    icon: "/icons/professional.svg",
    alt: "Expert Professionals",
    title: "Expert Professionals",
    description: "All around repairing services from Kathmandu."
  },
  {
    id: 3,
    icon: "/icons/technician.svg",
    alt: "Hire a Technician",
    title: "Hire a Technician",
    description: "Hire a technician for your home from Kathmandu."
  },
  {
    id: 4,
    icon: "/icons/frame.svg",
    alt: "Customer Support",
    title: "Customer Support",
    description: "Excellent Customer Support from Kathmandu."
  }
];
