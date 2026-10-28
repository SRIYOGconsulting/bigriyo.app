import { contactBoxLinks, footerColumns, footSocialLinks } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import AppLogo from "./ui/AppLogo";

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
      <ul className="space-y-2 md:space-y-4 text-sm text-secondary-foreground/80">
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
    <footer className="bg-secondary text-secondary-foreground py-8 md:py-12">
      <div className="max-w-7xl mx-auto px-4 lg:px-0">
        <section className="mb-6 mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-col gap-2 text-center md:text-left max-w-[50%]">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold">
                Join as a professional and start earning with BIGRIYO.
              </h2>
              <p className="text-sm md:text-base text-secondary-foreground/80">
                Connect with customers, showcase your repairing skills, and grow your professional opportunities with
                BIGRIYO.
              </p>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-2">
              <Link
                href="/career"
                className="border md:border-2 md:font-semibold px-4 py-2 rounded-3xl text-sm hover:bg-primary hover:border-primary">
                We are Hiring
              </Link>
              <Link
                href="/register/professional"
                className="border md:border-2 md:font-semibold px-4 py-2 rounded-3xl text-sm hover:bg-primary hover:border-primary">
                Register as Professional
              </Link>
            </div>
          </div>
        </section>
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-16 my-12 md:my-24">
          <div className="space-y-4 md:space-y-6 text-sm col-span-2">
            <div className="flex items-center font-bold gap-1 text-xl">
              <AppLogo className="" /> Repairing Services
            </div>
            <p className="leading-relaxed text-secondary-foreground/80">
              <strong>BIGRIYO</strong> is a repairing service aggregator digital platform based in Kamalpokhari,
              Kathmandu, Nepal, connecting customers with professional, reliable, genuine, insured, and vetted repair
              service providers for their homes, offices, businesses, or wherever repair solutions are needed.
            </p>
          </div>
          {footerColumns.map((col, idx) => (
            <FootItem key={idx} heading={col.heading} links={col.links} />
          ))}
        </section>

        <section className="my-12 md:my-24">
          <h3 className="text-xl md:tetx-3xl font-bold">Company Information</h3>
          <div className="flex flex-col lg:flex-row lg:justify-between gap-4 lg:gap-8 mt-8">
            <div className="flex items-center gap-4">
              {footSocialLinks.map((link, idx) => (
                <SocialIcon key={idx} href={link.href} src={link.src} alt={link.alt} />
              ))}
            </div>
            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              {contactBoxLinks.map((link, idx) => (
                <ContactBox key={idx} href={link.href} src={link.src} alt={link.alt} label={link.label} />
              ))}
            </div>
          </div>
        </section>

        {/* Legal Section */}
        <section className="mt-6 pt-6 flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-2 border-t text-xs md:text-sm text-center md:text-left md:font-semibold">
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
      </div>
    </footer>
  );
};

export default Footer;
