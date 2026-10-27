import { contactBoxLinks, footerColumns, footSocialLinks } from "@/constants";
import NewsLetter from "@/components/footer/NewsLetter";
import AppLogo from "@/components/ui/AppLogo";
import Image from "next/image";
import Link from "next/link";

interface FootLink {
  label: string;
  href: string;
  isExternal?: boolean;
}

interface FootItemProps {
  heading: string;
  links: FootLink[];
}

function FootItem({ heading, links }: FootItemProps) {
  return (
    <div>
      <h3 className="font-semibold mb-4 text-base">{heading}</h3>
      <ul className="space-y-2 md:space-y-4 text-sm text-muted-foreground">
        {links.map((link, index) => (
          <li key={index} className="cursor-pointer">
            {link.isExternal ? (
              <Link href={link.href} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                {link.label}
              </Link>
            ) : (
              <Link href={link.href} className="hover:text-primary">
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

interface SocialIconProps {
  src: string;
  alt: string;
  href: string;
}

function SocialIcon({ alt, src, href }: SocialIconProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="relative w-6 h-6 transition hover:opacity-60 hover:scale-110">
      <Image fill src={src} alt={alt} sizes="(max-width:640px) 20px, 24px" className="object-contain" />
    </Link>
  );
}

interface ContactBoxProps {
  src: string;
  alt: string;
  href: string;
  label: string;
  isExternal?: boolean;
}

function ContactBox({ alt, src, href, label, isExternal }: ContactBoxProps) {
  return isExternal ? (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 border-2 rounded-lg px-6 py-3 w-full md:w-auto">
      <Image src={src} alt={alt} width={24} height={24} className="h-6 w-6" />
      <span className="text-sm">{label}</span>
    </Link>
  ) : (
    <Link href={href} className="flex items-center gap-2 border-2 rounded-lg px-6 py-3 w-full md:w-auto">
      <Image src={src} alt={alt} width={24} height={24} className="h-6 w-6" />
      <span className="text-sm">{label}</span>
    </Link>
  );
}

const Footer = () => {
  return (
    <>
      <NewsLetter />
      <footer className="relative py-8 md:py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-0 flex flex-col lg:flex-row lg:justify-between gap-6">
          {/* Brand Information */}
          <div className="w-full lg:w-[45%] space-y-2 md:space-y-6">
            <p className="text-[15px] leading-relaxed">
              <strong>BIGRIYO</strong> is a repairing service aggregator digital platform based in Kamalpokhari,
              Kathmandu, Nepal, connecting customers with professional, reliable, genuine, insured, and vetted repair
              service providers for their homes, offices, businesses, or wherever repair solutions are needed.
            </p>
            <p className="text-[15px] leading-relaxed">
              Our mission is to connect customers with the right service professionals based on their expertise, service
              area, availability, and specific repair requirements. By leveraging technology and AI, BIGRIYO aims to
              make finding and hiring the right repair professional simple, smart, reliable, and efficient while
              creating better opportunities for skilled professionals to serve customers.
            </p>
          </div>

          {/* Footer Quick Links */}
          <div className="w-full lg:w-[50%] grid grid-cols-2 md:grid-cols-4 gap-4">
            {footerColumns.map((col, idx) => (
              <FootItem key={idx} heading={col.heading} links={col.links} />
            ))}
          </div>
        </div>

        {/* Social and Contact Links */}
        <section className="max-w-7xl mx-auto px-4 lg:px-0 flex flex-col lg:flex-row lg:justify-between gap-4 md:gap-8 mt-8">
          <div className="flex items-center gap-4">
            <AppLogo className="hidden" />
            {footSocialLinks.map((link, idx) => (
              <SocialIcon key={idx} href={link.href} src={link.src} alt={link.alt} />
            ))}
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            {contactBoxLinks.map((link, idx) => (
              <ContactBox key={idx} href={link.href} src={link.src} alt={link.alt} label={link.label} />
            ))}
          </div>
        </section>

        {/* Legal Section */}
        <section className="max-w-7xl mx-auto px-4 lg:px-0 mt-6 pt-6 flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-2 border-t text-xs md:text-sm text-center md:text-left md:font-semibold">
          <p className="flex flex-col md:flex-row items-center gap-2 md:gap-1">
            <span>All Rights Reserved. &copy; 2018-{new Date().getFullYear()}</span>
            <span>BIGRIYO ( A SRIYOG Consulting Initiative )</span>
          </p>

          <div className="space-x-2 font-semibold">
            <Link href="/disclaimer">Disclaimer</Link>
            <span>|</span>
            <Link href="/tos">Terms of Service</Link>
            <span>|</span>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
        </section>
      </footer>
    </>
  );
};

export default Footer;
