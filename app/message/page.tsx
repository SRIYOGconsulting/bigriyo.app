import ClapButton from "@/components/ui/ClapButton";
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
          subHeading="Meet the mind architecting BIGRIYO and connect with our tech leadership at SRIYOG Consulting."
        />
        <blockquote className="border-l-4 border-secondary pl-4 md:pl-6 py-2 mb-8 italic md:text-lg lg:text-xl text-muted-foreground">
          "Smart digital transformation doesn't just solve today's problems-it prepares organizations for the future."
        </blockquote>

        <div className="space-y-6">
          <p className="text-justify leading-relaxed">
            Technology has been connecting everyone from one corner of the globe to another in the fastest way.
            Businesses and organizations need a strong digital presence and must adopt technology effectively to stay
            ahead in competition. My journey into technology began over a decade ago when I founded
            <strong> PRACAS Infosys</strong> in 2007 A.D. in Biratnagar. I aimed to leverage digital solutions to
            address local challenges and foster economic development.
          </p>
          <p className="text-justify leading-relaxed">
            My vision has always been to create meaningful impact. I have worked with over 500 clients across 15
            countries, helping them with websites, mobile apps, SEO, social media, corporate emails, and IT consulting.
            We believe in smart digital transformation solutions that solve today's problems and prepare organizations
            for the future. Our commitment is to deliver excellence and measurable value through every service.
          </p>
          <p className="text-justify leading-relaxed">
            Technology is transforming industries globally, creating opportunities for innovation and growth. At Sriyog,
            we harness these advancements to support businesses and individuals in achieving their highest potential.
            Good IT practices help businesses grow faster, enhance digital presence, optimize workforce, protect data,
            and safeguard reputation against digital threats like hacking, ransomware, or identity theft.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-10 py-6 border-y border-border text-center">
          <div>
            <p className="text-2xl md:text-3xl font-bold text-secondary">2007</p>
            <p className="text-xs md:text-sm text-muted-foreground">Journey Started</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-bold text-secondary">500+</p>
            <p className="text-xs md:text-sm text-muted-foreground">Clients Served</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-bold text-secondary">15+</p>
            <p className="text-xs md:text-sm text-muted-foreground">Countries Reached</p>
          </div>
          <div>
            <p className="text-2xl md:text-3xl font-bold text-secondary">18y+</p>
            <p className="text-xs md:text-sm text-muted-foreground">Industry Experience</p>
          </div>
        </div>

        <div className="my-10">
          <h3 className="text-lg font-semibold mb-4">Core Focus Areas</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg border border-border bg-card text-card-foreground">
              <h4 className="font-semibold text-base mb-1">Digital Transformation</h4>
              <p className="text-sm text-muted-foreground">
                Building scalable websites, mobile apps, and digital strategies that keep organizations competitive.
              </p>
            </div>
            <div className="p-4 rounded-lg border border-border bg-card text-card-foreground">
              <h4 className="font-semibold text-base mb-1">Workforce Optimization</h4>
              <p className="text-sm text-muted-foreground">
                Streamlining daily operations and equipping teams with modern IT consulting and cloud workflows.
              </p>
            </div>
            <div className="p-4 rounded-lg border border-border bg-card text-card-foreground">
              <h4 className="font-semibold text-base mb-1">Security &amp; Reputation</h4>
              <p className="text-sm text-muted-foreground">
                Safeguarding business data and brand trust against hacking, ransomware, and identity theft.
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse md:flex-row items-center md:items-end justify-between gap-2">
          <div className="text-center md:text-left">
            <p className="font-semibold text-2xl">Prakash Upreti</p>
            <p className="text-sm text-muted-foreground font-medium">Chief Technology Officer (CTO)</p>
            <div className="flex flex-col items-center md:flex-row md:items-end gap-4">
              <div>
                <p className="font-medium text-sm my-2 md:my-4">
                  <Link href="mailto:pracas@sriyog.com">pracas@sriyog.com</Link>
                </p>
                <div className="flex items-center justify-center md:justify-start gap-2">
                  {["x", "linkedin"].map((social) => (
                    <Link
                      key={social}
                      href={`https://${social}.com`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative flex items-center justify-center rounded-full border border-border bg-card hover:bg-accent transition-colors shrink-0">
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
              <ClapButton />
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
      </div>
    </>
  );
};

export default Message;
