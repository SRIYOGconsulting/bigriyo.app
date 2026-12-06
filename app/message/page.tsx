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
        <section className="bg-card text-card-foreground rounded-lg p-4 md:p-8 lg:p-12">
          <div className="space-y-6 text-justify leading-relaxed">
            <p>
              Technology has been connecting everyone from one corner of the globe to another in the fastest way.
              Businesses and organizations need a strong digital presence and must adopt technology effectively to stay
              ahead in competition. My journey into technology began over a decade ago when I founded
              <strong> PRACAS Infosys</strong> in 2007 A.D. in Biratnagar. I aimed to leverage digital solutions to
              address local challenges and foster economic development.
            </p>
            <p>
              My vision has always been to create meaningful impact. I have worked with over 500 clients across 15
              countries, helping them with websites, mobile apps, SEO, social media, corporate emails, and IT
              consulting. We believe in smart digital transformation solutions that solve today's problems and prepare
              organizations for the future. Our commitment is to deliver excellence and measurable value through every
              service.
            </p>
            <p>
              Technology is transforming industries globally, creating opportunities for innovation and growth. At
              Sriyog, we harness these advancements to support businesses and individuals in achieving their highest
              potential. Good IT practices help businesses grow faster, enhance digital presence, optimize workforce,
              protect data, and safeguard reputation against digital threats like hacking, ransomware, or identity
              theft.
            </p>
          </div>
          <div className="flex flex-col-reverse md:flex-row items-center md:items-end justify-between gap-2">
            <div className="text-center md:text-left">
              <p className="font-semibold text-2xl">Prakash Upreti</p>
              <p className="font-medium text-sm mb-2 md:mb-4">
                <Link href="mailto:pracas@sriyog.com">pracas@sriyog.com</Link>
              </p>
              <div className="flex items-center justify-center md:justify-start gap-2">
                {["x", "linkedin"].map((social) => (
                  <Link
                    key={social}
                    href={`https://${social}.com`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative flex items-center justify-center rounded-full bg-card hover:bg-accent transition-colors shrink-0">
                    <Image
                      width={32}
                      height={32}
                      src={`/icons/${social}.svg`}
                      alt={social}
                      className="object-contain p-2 dark:invert"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </div>
            <Image
              src="/about/5.webp"
              alt="Director"
              width={800}
              height={800}
              className="w-32 md:w-48 object-cover rounded-full aspect-square border border-border"
            />
          </div>
        </section>
      </div>
    </>
  );
};

export default Message;
