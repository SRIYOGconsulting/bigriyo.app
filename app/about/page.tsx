import ClapButton from "@/components/ui/ClapButton";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";
import Image from "next/image";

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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="w-1/2 mx-auto rounded-lg md:order-2">
              <Image
                src="/about/1.webp"
                alt="Repair Center Workshop"
                width={800}
                height={600}
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="md:order-1 bg-card text-card-foreground rounded-lg p-4 shadow-md">
              <p className="leading-relaxed">
                <strong>BIGRIYO</strong> is a professional repairing service aggregator based in Kamalpokhari,
                Kathmandu, Nepal, connecting customers with reliable, skilled, and verified service professionals for a
                wide range of repair and maintenance needs. Whether you need a repair service at your home, office,
                business, or any other location, BIGRIYO helps you find the right professional for the job.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="w-1/2 mx-auto rounded-lg">
              <Image
                src="/about/2.webp"
                alt="Smart Repair Technology"
                width={800}
                height={600}
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="bg-card text-card-foreground rounded-lg p-4 shadow-md space-y-4">
              <p className="leading-relaxed">
                Our platform is dedicated to providing professional, reliable, genuine, insured, and vetted repair
                services through a smart and technology-driven approach. We connect customers with service professionals
                based on their expertise, service area, availability, and the specific nature of the repair or
                maintenance requirement.
              </p>
              <p className="leading-relaxed">
                At BIGRIYO, our mission is to make finding and hiring the right repair professional simple, convenient,
                transparent, and efficient. By leveraging technology and Artificial Intelligence (AI), we aim to
                intelligently match customers with suitable service providers who have the right skills and experience
                to solve their specific problems.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="w-1/2 mx-auto rounded-lg md:order-2">
              <Image
                src="/about/3.webp"
                alt="Connecting Professionals"
                width={800}
                height={600}
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="bg-card text-card-foreground rounded-lg p-4 shadow-md space-y-4 md:order-1">
              <p className="leading-relaxed">
                We are also committed to creating better opportunities for skilled service professionals by connecting
                them with customers who need their expertise. BIGRIYO bridges the gap between customers looking for
                dependable repair solutions and professionals looking for genuine opportunities to serve customers
                efficiently and professionally.
              </p>
              <p className="leading-relaxed">
                From home repairs and office maintenance to specialized repair services, BIGRIYO is building a trusted
                digital platform for finding professional repair services in Kathmandu and beyond.
              </p>
            </div>
          </div>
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
