import { contactCards, quickContacts } from "@/data";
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6">
            <div className="border border-border rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-3">Welcome to SRIYOG Consulting!</h2>
              <p className=" text-sm mb-4">
                BIGRIYO is one of the initiatives of SRIYOG Consulting! We're located at Kamalpokhari, Kathmandu, Nepal,
                providing more than professional repairing services.
              </p>
              <div className="rounded-lg overflow-hidden border border-border h-64 md:h-96 mb-3">
                <iframe src={ENV.site.location.url} width="100%" height="100%"></iframe>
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
                <div key={index} className="flex items-center gap-4 rounded-lg p-3 md:p-6 border border-border">
                  <div className="bg-secondary rounded-lg p-4 shrink-0">
                    <Image width={36} height={36} src={card.icon} alt={card.title} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{card.title}</h3>
                    <p className="text-sm">{card.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>

        <div className="text-center mt-8 mb-4 lg:my-12">
          <h2 className="text-3xl mb-4 lg:mb-12">Quick Contact</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
            {quickContacts.map((contact, index) => (
              <div key={index} className="rounded-lg text-center">
                <Image
                  width={144}
                  height={144}
                  src={contact.image}
                  alt={contact.name}
                  className="w-48 lg:w-56 h-48 lg:h-56 mx-auto rounded-full object-cover"
                />
                <h3 className="text-2xl mt-2">{contact.name}</h3>
                <p className=" text-base mb-6">{contact.designation}</p>
                <Link
                  href={`mailto:${contact.email}`}
                  className="rounded-lg bg-secondary border-2 border-border px-6 py-3 text-sm font-semibold text-secondary-foreground shadow-md transition-colors hover:bg-secondary/90">
                  Email
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-6 mt-8 rounded-lg bg-secondary text-secondary-foreground shadow-md">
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
