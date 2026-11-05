import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Message | BIGRIYO",
  description: "Read the message from the mind behind BIGRIYO."
};

const Message = () => {
  return (
    <>
      <Ribbon name="Message" showFontSize={true} />
      <div className="max-w-7xl mx-auto my-4 lg:my-12 px-4 lg:px-0">
        <Heading
          heading="Message From CTO"
          subHeading="Read the message from the mind behind BIGRIYO. Connect with our CTO at BIGRIYO & SRIYOG Consulting."
        />
        <div className="border border-border rounded-lg shadow-md p-4 lg:p-8">
          <section className="flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-12 mb-6">
            <div className="space-y-4 shrink-0">
              <Image
                height={600}
                width={800}
                src="/message/1.webp"
                alt="CTO"
                className="mx-auto w-56 h-56 object-contain"
              />
              <Link href="mailto:pracas@sriyog.com" className="font-semibold text-xl hover:text-primary">
                Prakash Upreti (PRACAS)
              </Link>
            </div>
            <div className="space-y-6 text-justify leading-relaxed">
              <p>
                Technology has been connecting everyone from one corner of the globe to another in the fastest way.
                Businesses and organizations need a strong digital presence and must adopt technology effectively to
                stay ahead in competition.
              </p>
              <p>
                My journey into technology began over a decade ago when I founded
                <strong> PRACAS Infosys</strong> in 2007 A.D. in Biratnagar. I aimed to leverage digital solutions to
                address local challenges and foster economic development.
              </p>
              <p>
                My vision has always been to create meaningful impact. I have worked with over 500 clients across 15
                countries, helping them with websites, mobile apps, SEO, social media, corporate emails, and IT
                consulting.
              </p>
              <p>
                We believe in smart digital transformation solutions that solve today's problems and prepare
                organizations for the future. Our commitment is to deliver excellence and measurable value through every
                service.
              </p>
            </div>
          </section>
          <section className="space-y-6 text-justify leading-relaxed">
            <p>
              Technology is transforming industries globally, creating opportunities for innovation and growth. At
              Sriyog, we harness these advancements to support businesses and individuals in achieving their highest
              potential.
            </p>
            <p>
              Good IT practices help businesses grow faster, enhance digital presence, optimize workforce, protect data,
              and safeguard reputation against digital threats like hacking, ransomware, or identity theft.
            </p>
          </section>
        </div>
      </div>
    </>
  );
};

export default Message;
