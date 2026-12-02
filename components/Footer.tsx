import { contactBoxLinks, footerColumns, footSocialLinks } from "@/constants";
import Image from "next/image";
import AppLogo from "@/components/ui/AppLogo";
import Link from "next/link";

const Footer = () => {
  return (
    <>
      <section className="bg-secondary text-secondary-foreground py-4 md:py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-0 flex flex-col lg:flex-row items-center justify-between gap-4">
          <div className="flex flex-col gap-2 text-center lg:text-left lg:max-w-[50%]">
            <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold">
              Join as a Professional and Start Earning with BIGRIYO.
            </h2>
            <p className="text-sm md:text-base text-secondary-foreground/80">
              Connect with customers, showcase your repairing skills, and grow your professional opportunities with
              BIGRIYO.
            </p>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-2">
            <Link
              href="/career"
              className="border md:border-2 md:font-semibold px-4 py-2 rounded-3xl text-sm hover:bg-primary hover:border-primary transition-colors">
              We are Hiring
            </Link>
            <Link
              href="/partner"
              className="border md:border-2 md:font-semibold px-4 py-2 rounded-3xl text-sm hover:bg-primary hover:border-primary transition-colors">
              Join Partnership
            </Link>
            <Link
              href="/register?role=provider"
              className="border md:border-2 md:font-semibold px-4 py-2 rounded-3xl text-sm hover:bg-primary hover:border-primary transition-colors">
              Join as Professional
            </Link>
          </div>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 lg:px-0">
        <section className="grid grid-cols-2 lg:grid-cols-6 gap-8 lg:gap-16 my-12">
          <div className="space-y-4 md:space-y-6 text-sm col-span-2">
            <div className="flex items-center gap-2 md:gap-4">
              <AppLogo className="hidden" />
              <div className="font-bold">
                <p className="text-sm md:text-2xl lg:text-md tracking-wide">BIGRIYO</p>
                <h3 className="text-md md:text-xl lg:text-sm text-muted-foreground">Professional Repairing Services</h3>
              </div>
            </div>
            <p className="leading-relaxed">
              <strong>BIGRIYO</strong> is a repairing service aggregator digital platform based in Kamalpokhari,
              Kathmandu, Nepal, connecting customers with professional, reliable, genuine, insured, and vetted repair
              service providers for their homes, offices, businesses, or wherever repair solutions are needed.
            </p>
            <p className="leading-relaxed lg:hidden">
              We connect customers with service professionals based on their expertise, service area, availability, and
              the specific nature of the repair or maintenance requirement. By leveraging technology and Artificial
              Intelligence (AI), we aim to intelligently match customers with suitable service providers who have the
              right skills and experience to solve their specific problems.
            </p>
          </div>
          {footerColumns.map((col, idx) => (
            <div key={idx}>
              <h3 className="font-semibold mb-4 text-base">{col.heading}</h3>
              <ul className="space-y-2 lg:space-y-4 text-sm">
                {col.links.map((link, index) => (
                  <li key={index} className="cursor-pointer">
                    <Link href={link.href} className="hover:text-primary">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        <section className="my-12 space-y-6 lg:space-y-2">
          <div className="flex flex-col lg:flex-row md:items-center justify-between gap-8 md:gap-4">
            <div className="flex items-center flex-wrap gap-2">
              {footSocialLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative flex items-center justify-center rounded-full bg-muted hover:bg-accent transition-colors shrink-0"
                  aria-label={link.alt}>
                  <Image
                    width={32}
                    height={32}
                    src={link.src}
                    alt={link.alt}
                    className="object-contain p-2 dark:invert"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
            <div className="flex flex-col md:flex-row md:items-center gap-4 shrink-0 text-secondary-foreground">
              {contactBoxLinks.map((link) =>
                link.isExternal ? (
                  <Link
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-secondary rounded-lg px-6 py-3 w-full md:w-auto">
                    <Image src={link.src} alt={link.alt} width={24} height={24} className="h-6 w-6" />
                    <span className="text-sm">{link.label}</span>
                  </Link>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-2 bg-secondary rounded-lg px-6 py-3 w-full md:w-auto">
                    <Image src={link.src} alt={link.alt} width={24} height={24} className="h-6 w-6" />
                    <span className="text-sm">{link.label}</span>
                  </Link>
                )
              )}
            </div>
          </div>
        </section>

        <section className="flex flex-col lg:flex-row items-center justify-center lg:justify-between gap-4 py-6 border-t text-xs md:text-sm text-center md:text-left md:font-semibold">
          <p className="flex flex-col md:flex-row items-center gap-4 md:gap-1">
            <span className="font-medium">All Rights Reserved. &copy; 2018-{new Date().getFullYear()}</span>
            <span className="font-medium">BIGRIYO ( A SRIYOG Consulting Initiative )</span>
          </p>

          <div className="space-x-4 font-semibold">
            <Link href="/privacy">Privacy Policy</Link>
            <span>|</span>
            <Link href="/disclaimer">Disclaimer</Link>
            <span>|</span>
            <Link href="/tos">Terms of Service</Link>
          </div>
        </section>
      </div>
    </>
  );
};

export default Footer;
