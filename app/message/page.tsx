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
      {/* Full-width Teal Ribbon Header */}
      <Ribbon name="Message" showFontSize={true} />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto my-4 lg:my-12 px-4 lg:px-0">
        {/* Message Paragraphs */}
        <section className="space-y-6 text-justify leading-relaxed mb-10">
          <p>
            Technology has been connecting everyone from one corner of the globe to another in the fastest way.
            Businesses and organizations need a strong digital presence and must adopt technology effectively to stay
            ahead in competition.
          </p>

          <p>
            My journey into technology began over a decade ago when I founded
            <strong> PRACAS Infosys</strong> in 2007 A.D. in Biratnagar. I aimed to leverage digital solutions to
            address local challenges and foster economic development.
          </p>

          <p>
            My vision has always been to create meaningful impact. I have worked with over 500 clients across 15
            countries, helping them with websites, mobile apps, SEO, social media, corporate emails, and IT consulting.
          </p>

          <p>
            Good IT practices help businesses grow faster, enhance digital presence, optimize workforce, protect data,
            and safeguard reputation against digital threats like hacking, ransomware, or identity theft.
          </p>
        </section>

        {/* Two Paragraphs + Image */}
        <section className="flex flex-wrap md:flex-nowrap items-start gap-10 mb-12">
          {/* Left Text */}
          <div className="w-full md:w-3/5 space-y-6 text-justify leading-relaxed">
            <p>
              Technology is transforming industries globally, creating opportunities for innovation and growth. At
              Sriyog, we harness these advancements to support businesses and individuals in achieving their highest
              potential.
            </p>

            <p>
              We believe in smart digital transformation solutions that solve today's problems and prepare organizations
              for the future. Our commitment is to deliver excellence and measurable value through every service.
            </p>
            {/* Contact Info */}
            <footer className="mt-10 text-left">
              <p className="text-xl font-bold">Prakash Upreti [ PRACAS ]</p>
              <p className="text-sm mb-2">Chief Technology Officer</p>
              <p className="font-medium mb-4">pracas@sriyog.com</p>

              {/* Social Icons */}
              <div className="flex gap-4 mt-3">
                <Link href="https://x.com" target="_blank" rel="noopener noreferrer">
                  <Image height={600} width={800} src="/icons/x.svg" alt="Twitter" className="w-5 h-5" />
                </Link>
                <Link href="https://linkedin.com/in/pracas" target="_blank" rel="noopener noreferrer">
                  <Image height={600} width={800} src="/icons/linkedin.svg" alt="LinkedIn" className="w-5 h-5" />
                </Link>
              </div>
            </footer>
          </div>

          {/* Right Image */}
          <div className="w-full md:w-1/3 flex justify-center md:justify-end">
            <div className="flex items-center justify-center rounded-full overflow-hidden shadow-md bg-gray-200">
              <Image height={600} width={800} src="/message/1.png" alt="CTO" className="object-cover" />
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Message;
