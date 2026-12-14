import ClapButton from "@/components/ui/ClapButton";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { workingProcess } from "@/constants";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | BIGRIYO",
  description: "Get to know the minds behind BIGRIYO and their origin."
};

interface AboutCardProps {
  title: string;
  image: string;
  desc: string;
}

const AboutCard: React.FC<AboutCardProps> = ({ title, image, desc }) => {
  return (
    <div className="flex flex-col md:flex-row lg:flex-col items-center gap-2 md:gap-4 bg-secondary text-secondary-foreground rounded-lg p-4 lg:p-6 border-2 border-border shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="relative w-16 h-16 lg:w-24 lg:h-24 mx-auto shrink-0">
        <Image
          fill
          src={image}
          alt={title}
          sizes="(min-width: 1024px) 96px, 64px"
          className="object-contain bg-muted/50 border border-border p-2 rounded-xl"
        />
      </div>
      <div className="md:space-y-2 text-center md:text-left lg:text-center">
        <h3 className="text-2xl lg:text-3xl font-bold">{title}</h3>
        <p className="text-sm lg:text-base lg:leading-relaxed">{desc}</p>
      </div>
    </div>
  );
};

const About = () => {
  return (
    <>
      <Ribbon name="About Us" showFontSize={true} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="About BIGRIYO & Team"
          subHeading="Learn about the origin and misson of BIGRIYO. Realize our motive and mission behind BIGRIYO."
        />
        <div className="space-y-12 md:space-y-16">
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="relative w-full h-64 lg:h-124 lg:aspect-square overflow-hidden rounded-lg lg:order-2">
              <Image
                fill
                src="/about/1.webp"
                alt="Repair Center Workshop"
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="pointer-events-none hidden dark:block absolute inset-0 bg-black/50" />
            </div>
            <div className="space-y-8 lg:space-y-12 lg:order-1">
              <h3 className="text-3xl lg:text-4xl font-bold">Professional Repairing Services in Kathmandu & Beyond</h3>
              <p className="leading-relaxed lg:leading-loose">
                <strong>BIGRIYO</strong> is a professional repairing service aggregator based in Kamalpokhari,
                Kathmandu, Nepal, connecting customers with reliable, skilled, and verified service professionals for a
                wide range of repair and maintenance needs. Whether you need a repair service at your home, office,
                business, or any other location, BIGRIYO helps you find the right professional for the job.
              </p>
              <div className="flex flex-col md:flex-row items-center justify-between gap-1 md:gap-0 text-center md:text-left rounded-2xl border-border border-transparent overflow-hidden">
                <p className="flex flex-col items-center bg-secondary text-secondary-foreground w-full px-3 py-2 md:py-4 lg:py-12">
                  <span className="text-3xl md:text-4xl font-black tracking-wide">10+</span>
                  <span className="text-sm font-bold">Years of Experience</span>
                </p>
                <p className="flex flex-col items-center bg-secondary text-secondary-foreground w-full px-3 py-2 md:py-4 lg:py-12">
                  <span className="text-3xl md:text-4xl font-black tracking-wide">50+</span>
                  <span className="text-sm font-bold">Projects Completed</span>
                </p>
                <p className="flex flex-col items-center bg-secondary text-secondary-foreground w-full px-3 py-2 md:py-4 lg:py-12">
                  <span className="text-3xl md:text-4xl font-black tracking-wide">100+</span>
                  <span className="text-sm font-bold">Monthly Repairs</span>
                </p>
              </div>
            </div>
          </section>

          <section className="my-12 lg:my-32">
            <div className="space-y-6 md:space-y-12">
              <h3 className="text-3xl lg:text-5xl font-black text-center tracking-wide">We Are Here For You</h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 md:gap-4 lg:gap-8">
                <AboutCard
                  title="Vision"
                  image="/about/2.webp"
                  desc="Our platform provides professional, reliable and vetted repair services through a smart and technology-driven approach."
                />
                <AboutCard
                  title="Mission"
                  image="/about/3.webp"
                  desc="At BIGRIYO, our mission is to make finding and hiring the right repair professional simple, convenient, transparent, and efficient."
                />
                <AboutCard
                  title="Motive"
                  image="/about/4.webp"
                  desc="We are committed to creating better opportunities for skilled service professionals by connecting them with customers."
                />
              </div>
            </div>
            <div className="mt-6 md:mt-12 flex justify-center">
              <Link
                href="/vmgo"
                className="rounded-lg bg-secondary border-2 border-border px-6 py-3 text-sm font-semibold text-secondary-foreground shadow-md transition-colors hover:bg-secondary/90">
                Our Goals
              </Link>
            </div>
          </section>

          <section className="my-12 lg:my-32">
            <div className="flex items-center gap-2">
              <div className="h-2 w-12 rounded-full bg-secondary/80"></div>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Simple Process</h3>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold my-2 md:my-4">How BIGRIYO Works</h2>
            <p className="md:text-lg font-medium text-muted-foreground mb-8 md:mb-12">
              From broken to smooth operation in three straightforward steps.
            </p>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {workingProcess.map((step) => (
                <div
                  key={step.number}
                  className="relative rounded-md border border-border bg-card p-6 text-card-foreground shadow-xs">
                  <div className="mb-4 flex h-8 w-8 items-center justify-center rounded bg-secondary text-base font-bold text-secondary-foreground">
                    {step.number}
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-secondary text-secondary-foreground rounded-lg p-4 md:p-8 lg:p-12">
            <h3 className="text-3xl lg:text-5xl font-black text-center tracking-wide mb-4 md:mb-12">
              Word From Our Director
            </h3>
            <div className="flex flex-col-reverse md:flex-col gap-4">
              <div className="space-y-2 text-center md:text-justify">
                <p className="leading-relaxed">
                  <strong>BIGRIYO</strong> bridges the gap between customers looking for dependable repair solutions and
                  professionals looking for genuine opportunities to serve customers efficiently and professionally.
                  From home repairs and office maintenance to specialized repair services, BIGRIYO is building a trusted
                  digital platform for finding professional repair services in Kathmandu and beyond.
                </p>
                <p className="hidden md:block leading-relaxed">
                  We connect customers with service professionals based on their expertise, service area, availability,
                  and the specific nature of the repair or maintenance requirement. By leveraging technology and
                  Artificial Intelligence (AI), we aim to intelligently match customers with suitable service providers
                  who have the right skills and experience to solve their specific problems.
                </p>
              </div>
              <div className="flex flex-col-reverse md:flex-row items-center md:items-end justify-between gap-2">
                <div className="text-center md:text-left">
                  <p className="font-semibold text-2xl">Prakash Upreti</p>
                  <p className="text-sm text-secondary-foreground font-medium opacity-80">
                    Chief Technology Officer (CTO)
                  </p>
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
                <Image
                  src="/about/5.webp"
                  alt="Director"
                  width={800}
                  height={800}
                  className="w-32 md:w-48 object-cover rounded-full aspect-square border border-border"
                />
              </div>
            </div>
          </section>
        </div>

        <div className="flex items-center justify-between gap-4 md:gap-8 p-4 md:p-6 mt-4 rounded-lg bg-secondary text-secondary-foreground shadow-md">
          <div className="space-y-2">
            <h3 className="text-xl md:text-2xl font-semibold">Appreciate our work?</h3>
            <p className="text-sm md:text-base leading-relaxed">
              Give us a clap to support the BIGRIYO movement in Kathmandu, Nepal & Beyond!
            </p>
          </div>
          <ClapButton />
        </div>
      </div>
    </>
  );
};

export default About;
