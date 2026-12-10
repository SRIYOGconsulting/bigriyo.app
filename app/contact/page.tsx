import { contactCards, contactInformation, quickContacts } from "@/constants";
import ContactForm from "@/components/contact/ContactForm";
import Ribbon from "@/components/ui/Ribbon";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ENV } from "@/constants";
import Heading from "@/components/ui/Heading";

export const metadata: Metadata = {
  title: "Quick Contact | BIGRIYO",
  description: "Contact BIGRIYO and our team regarding your queries."
};

const Contact = () => {
  return (
    <>
      <Ribbon name="Contact" showFontSize={false} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="Contact BIGRIYO & Team"
          subHeading="Contact Us & Relay Your Queries via the form or quick contacts below. Please check the FAQ page as well."
        />
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="relative w-full h-64 lg:h-132 lg:aspect-square overflow-hidden rounded-lg lg:order-2">
            <Image
              fill
              src="/about/1.webp"
              alt="Repair Center Workshop"
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="pointer-events-none hidden dark:block absolute inset-0 bg-black/50" />
          </div>
          <div className="space-y-6 lg:order-1">
            <h3 className="text-3xl md:text-4xl font-black">Contact Information</h3>
            <p className="leading-relaxed font-medium text-lg">
              If you have any questions or need further assistance, please feel free to reach out to us. We are
              committed to providing you with the best service and support. Your satisfaction is our priority.
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-1 gap-3 md:gap-6">
              {contactInformation.map((contactInfo) => (
                <Link key={contactInfo.id} href={contactInfo.href} className="group flex items-center gap-4">
                  <div className="bg-secondary/80 rounded-full w-12 h-12 p-3">
                    <Image
                      width={32}
                      height={32}
                      src={contactInfo.image}
                      alt={contactInfo.title}
                      className="object-cover"
                    />
                  </div>
                  <p className="flex flex-col">
                    <span className="text-md md:text-lg font-bold">{contactInfo.title}</span>
                    <span className="text-sm md:text-md text-muted-foreground font-medium transition-colors duration-300 group-hover:text-primary">
                      {contactInfo.info}
                    </span>
                  </p>
                </Link>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="tel:+9779852024365"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-3 bg-primary text-primary-foreground rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
                <Image width={24} height={24} src="/icons/phone.svg" alt="Phone" />
                <span className="text-sm md:text-md font-semibold">Direct Call</span>
              </Link>
              <Link
                href="https://wa.me/9779852024365"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 p-3 bg-primary text-primary-foreground rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
                <Image width={24} height={24} src="/icons/whatsapp.svg" alt="WhatsApp" />
                <span className="text-sm md:text-md font-semibold">WhatsApp Call</span>
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-8 mb-4 lg:mt-24 lg:mb-12">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 lg:mb-12 text-center">Find Us Here</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="border-2 border-border rounded-lg p-6 shadow-md">
                <h2 className="text-2xl font-bold mb-3">Our Location</h2>
                <p className=" text-sm mb-4">
                  BIGRIYO is one of the initiatives of SRIYOG Consulting! We're located at Kamalpokhari, Kathmandu,
                  providing more than professional repairing services.
                </p>
                <div className="relative rounded-lg overflow-hidden border border-border h-64 md:h-96 mb-3">
                  <iframe
                    src={ENV.site.location.url}
                    title="Location map"
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                  <div className="pointer-events-none hidden dark:block absolute inset-0 bg-black/50" />
                </div>
                <Link
                  href={ENV.site.location.direction}
                  target="_blank"
                  rel="noopener noreferrer"
                  className=" hover:text-secondary font-medium text-sm">
                  Directions →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {contactCards.map((card, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 rounded-lg p-3 md:p-6 border-2 border-border shadow-md">
                    <div className="bg-secondary rounded-lg p-3 shrink-0">
                      <Image
                        width={36}
                        height={36}
                        src={card.icon}
                        alt={card.title}
                        className="w-6 h-6 md:w-12 md:h-12"
                      />
                    </div>
                    <div>
                      <h3 className="text-md md:text-lg font-bold">{card.title}</h3>
                      <p className="text-sm text-muted-foreground">{card.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <ContactForm />
          </div>
        </section>

        <section className="mt-8 lg:mt-24">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 lg:mb-12 text-center">Quick Contact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2 lg:gap-12">
            {quickContacts.map((contact, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-between gap-4 md:gap-8 rounded-lg p-4 md:p-6 border-2 border-secondary shadow-lg">
                <div className="flex flex-col items-center gap-2">
                  <Image
                    width={144}
                    height={144}
                    src={contact.image}
                    alt={contact.name}
                    className="w-32 lg:w-48 h-32 lg:h-48 md:mx-auto rounded-full object-cover border border-secondary"
                  />
                  <div className="text-center space-y-1">
                    <h3 className="md:text-xl font-medium">{contact.name}</h3>
                    <p className="text-xs md:text-md bg-muted text-muted-foreground px-2 py-1 rounded-full">
                      {contact.designation}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4 w-full text-center">
                  <Link
                    href={`mailto:${contact.email}`}
                    className="w-full px-5 py-3 bg-secondary text-secondary-foreground text-sm font-medium rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
                    Email
                  </Link>
                  <Link
                    href={`tel:${contact.phone}`}
                    className="w-full px-5 py-3 bg-secondary text-secondary-foreground text-sm font-medium rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground">
                    Phone
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 mt-8 p-6 rounded-lg bg-secondary text-secondary-foreground shadow-md">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-semibold">Check the FAQ Page?</h3>
            <p className="text-sm md:text-base leading-relaxed">
              The FAQ page has a list of commonly asked questions. Maybe your query has already been answered.
            </p>
          </div>
          <Link
            href="/faq"
            className="shrink-0 border md:border-2 md:font-semibold px-4 py-2 rounded-3xl text-sm hover:bg-primary hover:border-primary">
            View FAQ
          </Link>
        </div>
      </div>
    </>
  );
};

export default Contact;
