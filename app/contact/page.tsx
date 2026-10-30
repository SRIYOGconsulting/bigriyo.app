import { services, team } from "@/data";
import ContactForm from "@/components/contact/ContactForm";
import Ribbon from "@/components/ui/Ribbon";
import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import { ENV } from "@/constants";

export const metadata: Metadata = {
  title: "Quick Contact | BIGRIYO",
  description: "Contact BIGRIYO and our team regarding your queries."
};

const Contact = () => {
  return (
    <>
      <Ribbon name="Contact" showFontSize={false} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 md:my-12">
        <div className="mb-4 md:mb-8 font-semibold text-center">
          <p className="text-lg md:text-xl text-muted-foreground">Contact Us & Relay Your Queries</p>
          <p className="hidden md:block text-3xl">BIGRIYO Repairing Services & Team</p>
        </div>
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
              {services.map((service, index) => (
                <div key={index} className="flex items-center gap-4 rounded-lg p-6 border border-border">
                  <div className="bg-secondary rounded-lg p-4 shrink-0">
                    <Image width={36} height={36} src={service.icon} alt={service.title} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold">{service.title}</h3>
                    <p className="text-sm">{service.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <ContactForm />
        </div>

        <div className="text-center my-12">
          <h2 className="text-3xl mb-12">Quick Contact</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12 max-w-6xl mx-auto">
            {team.map((member, index) => (
              <div key={index} className="rounded-lg text-center">
                <Image
                  width={144}
                  height={144}
                  src={member.image}
                  alt={member.name}
                  className="w-48 md:w-56 h-48 md:h-56 mx-auto rounded-full object-cover"
                />
                <h3 className="text-2xl mt-2">{member.name}</h3>
                <p className=" text-base mb-6">{member.designation}</p>
                <Link
                  href={`mailto:${member.email}`}
                  className="px-5 cursor-pointer py-2 border border-secondary rounded hover:bg-secondary hover:text-secondary-foreground transition-colors font-semibold">
                  eMail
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
