import ClapButton from "@/components/ui/ClapButton";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us | BIGRIYO",
  description: "Get to know the minds behind BIGRIYO and their origin."
};

const About = () => {
  return (
    <>
      <Ribbon name="About Us" showFontSize={true} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="About BIGRIYO & Team"
          subHeading="Learn about the origin and misson of BIGRIYO. Learn who we are and what we do."
        />
        <div className="space-y-12 md:space-y-16">
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="rounded-lg lg:order-2">
              <Image
                src="/about/1.webp"
                alt="Repair Center Workshop"
                width={800}
                height={800}
                className="block w-full lg:w-4/5 lg:ml-auto h-auto object-cover rounded-lg lg:aspect-square"
              />
            </div>
            <div className="lg:order-1">
              <h3 className="text-3xl lg:text-4xl font-extrabold">Best Repair & Maintenance Services in Nepal</h3>
              <p className="leading-loose my-4">
                <strong>BIGRIYO</strong> is a professional repairing service aggregator based in Kamalpokhari,
                Kathmandu, Nepal, connecting customers with reliable, skilled, and verified service professionals for a
                wide range of repair and maintenance needs. Whether you need a repair service at your home, office,
                business, or any other location, BIGRIYO helps you find the right professional for the job.
              </p>
              <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left bg-muted rounded-lg p-4 md:p-8">
                <p className="flex flex-col">
                  <span className="text-3xl font-black tracking-wide">10+</span>
                  <span className="text-sm font-bold">Years of Experience</span>
                </p>
                <p className="flex flex-col">
                  <span className="text-3xl font-black tracking-wide">50+</span>
                  <span className="text-sm font-bold">Projects Completed</span>
                </p>
                <p className="flex flex-col">
                  <span className="text-3xl font-black tracking-wide">100+</span>
                  <span className="text-sm font-bold">Monthly Repairs</span>
                </p>
              </div>
            </div>
          </section>

          <section className="my-12 space-y-6 md:space-y-12 lg:my-32">
            <h3 className="text-3xl lg:text-5xl font-black text-center tracking-wide">We Are Here For You</h3>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-8 text-center">
              <div className="bg-muted rounded-lg p-4 md:p-6 border-2 border-secondary hover:shadow-lg transition-shadow duration-300">
                <Image
                  src="/about/2.webp"
                  alt="Vision"
                  width={800}
                  height={600}
                  className="w-24 mx-auto h-auto object-contain aspect-square bg-secondary/50 rounded-full p-4 border-2 border-secondary/20"
                />
                <h3 className="text-3xl font-bold mt-2 mb-4">Vision</h3>
                <p className="leading-relaxed">
                  Our platform provides professional, reliable and vetted repair services through a smart and
                  technology-driven approach.
                </p>
              </div>
              <div className="bg-muted rounded-lg p-4 md:p-6 border-2 border-secondary hover:bg-card transition duration-300">
                <Image
                  src="/about/3.webp"
                  alt="Mission"
                  width={800}
                  height={600}
                  className="w-24 mx-auto h-auto object-contain aspect-square bg-secondary/50 rounded-full p-4 border-2 border-secondary/20"
                />
                <h3 className="text-3xl font-bold mt-2 mb-4">Mission</h3>
                <p className="leading-relaxed">
                  At BIGRIYO, our mission is to make finding and hiring the right repair professional simple,
                  convenient, transparent, and efficient.
                </p>
              </div>
              <div className="bg-muted rounded-lg p-4 md:p-6 border-2 border-secondary hover:bg-card transition duration-300">
                <Image
                  src="/about/4.webp"
                  alt="Motive"
                  width={800}
                  height={600}
                  className="w-24 mx-auto h-auto object-contain aspect-square bg-secondary/50 rounded-full p-4 border-2 border-secondary/20"
                />
                <h3 className="text-3xl font-bold mt-2 mb-4">Motive</h3>
                <p className="leading-relaxed">
                  We are committed to creating better opportunities for skilled service professionals by connecting them
                  with customers.
                </p>
              </div>
            </div>
          </section>

          <section className="bg-muted rounded-lg p-4 md:p-8 lg:p-12">
            <h3 className="text-3xl lg:text-5xl font-black text-center tracking-wide mb-4 md:mb-12">
              Word From Our Director
            </h3>
            <div className="flex flex-col-reverse md:flex-col gap-4">
              <p className="leading-relaxed text-justify">
                We connect customers with service professionals based on their expertise, service area, availability,
                and the specific nature of the repair or maintenance requirement. By leveraging technology and
                Artificial Intelligence (AI), we aim to intelligently match customers with suitable service providers
                who have the right skills and experience to solve their specific problems. BIGRIYO bridges the gap
                between customers looking for dependable repair solutions and professionals looking for genuine
                opportunities to serve customers efficiently and professionally. From home repairs and office
                maintenance to specialized repair services, BIGRIYO is building a trusted digital platform for finding
                professional repair services in Kathmandu and beyond.
              </p>
              <div className="flex flex-col-reverse md:flex-row items-center md:items-end justify-between gap-2">
                <div>
                  <p className="font-semibold text-2xl">Prakash Upreti</p>
                  <p className="font-medium text-sm mb-2 md:mb-4">pracas@sriyog.com</p>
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
                  className="w-48 object-cover rounded-full aspect-square"
                />
              </div>
            </div>
          </section>
        </div>

        <div className="flex items-center justify-between gap-8 p-6 mt-8 rounded-lg bg-secondary text-secondary-foreground shadow-md">
          <div className="space-y-2">
            <h3 className="text-xl md:text-2xl font-semibold">Appreciate our work?</h3>
            <p className="text-sm md:text-base leading-relaxed">
              Give us a clap to support the BIGRIYO movement across Nepal!
            </p>
          </div>
          <ClapButton />
        </div>
      </div>
    </>
  );
};

export default About;
