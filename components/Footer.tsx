import { contactBoxLinks, footerColumns, footSocialLinks } from "@/constants";
import Image from "next/image";
import Link from "next/link";
import AppLogo from "./ui/AppLogo";

const Footer = () => {
  return (
    <>
      <section className="bg-secondary text-secondary-foreground py-4 md:py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-0 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-2 text-center lg:text-left lg:max-w-[50%]">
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
              Join as a Professional
            </Link>
          </div>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 lg:px-0">
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-16 my-12">
          <div className="space-y-4 md:space-y-6 text-sm col-span-2">
            <div className="flex items-center font-bold gap-1 text-xl">
              <AppLogo className="" /> Repairing Services
            </div>
            <p className="leading-relaxed">
              <strong>BIGRIYO</strong> is a repairing service aggregator digital platform based in Kamalpokhari,
              Kathmandu, Nepal, connecting customers with professional, reliable, genuine, insured, and vetted repair
              service providers for their homes, offices, businesses, or wherever repair solutions are needed.
            </p>
          </div>
          {footerColumns.map((col, idx) => (
            <div key={idx}>
              <h3 className="font-semibold mb-4 text-base">{col.heading}</h3>
              <ul className="space-y-2 lg:space-y-4 text-sm">
                {col.links.map((link, index) => (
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
          ))}
        </section>

        <section className="my-12 space-y-6 lg:space-y-2">
          <h3 className="text-xl md:tetx-2xl font-semibold md:text-center lg:text-left">Follow Us</h3>
          <div className="flex flex-col lg:flex-row md:items-center justify-between gap-8 md:gap-4">
            <div className="flex md:items-center gap-4">
              {footSocialLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex items-center justify-center w-8 h-8 p-4 rounded-full bg-muted hover:bg-accent transition-colors shrink-0"
                  aria-label={link.alt}>
                  <Image
                    fill
                    sizes="36px"
                    src={link.src}
                    alt={link.alt}
                    className="object-contain p-2 dark:invert"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
            <div className="flex flex-col md:flex-row md:items-center gap-4 shrink-0">
              {contactBoxLinks.map((link) =>
                link.isExternal ? (
                  <Link
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 border-2 rounded-lg px-6 py-3 w-full md:w-auto">
                    <Image src={link.src} alt={link.alt} width={24} height={24} className="h-6 w-6" />
                    <span className="text-sm">{link.label}</span>
                  </Link>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-2 border-2 rounded-lg px-6 py-3 w-full md:w-auto">
                    <Image src={link.src} alt={link.alt} width={24} height={24} className="h-6 w-6" />
                    <span className="text-sm">{link.label}</span>
                  </Link>
                )
              )}
            </div>
          </div>
        </section>

        {/* Legal Section */}
        <section className="my-6 pt-6 flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-2 border-t text-xs md:text-sm text-center md:text-left md:font-semibold">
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
    </>
  );
};

export default Footer;
