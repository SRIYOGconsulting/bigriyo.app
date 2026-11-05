import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Why Us | BIGRIYO",
  description: "Get to know the reasons to choose BIGRIYO."
};

const WhyUs = () => {
  return (
    <>
      <Ribbon name="Why Us" showFontSize={false} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="Why Choose BIGRIYO?"
          subHeading="Get to know the reasons to choose BIGRIYO and how we proceed with the services we provide."
        />

        <div className="space-y-12 md:space-y-16">
          {/* SECTION 1 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <Image
              height={800}
              width={800}
              src="/why/1.webp"
              alt="Skilled Repair Professionals"
              className="w-full h-auto object-cover rounded-xl aspect-square md:order-2"
            />
            <div className="leading-relaxed space-y-4 md:order-1">
              <h1 className="text-xl md:text-2xl lg:text-3xl font-semibold">
                We Make Finding Reliable Repair Professionals Simple
              </h1>
              <p>
                At BIGRIYO, we’ve built a modern repair aggregator platform that connects customers in Kamalpokhari,
                Kathmandu, and beyond with skilled, verified service professionals. No more searching through unverified
                listings; get the right expert for home, office, or commercial repair needs seamlessly.
              </p>
            </div>
          </div>

          {/* SECTION 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <Image
              height={800}
              width={800}
              src="/why/2.webp"
              alt="Vetted Repair Experts"
              className="w-full h-auto object-cover rounded-xl aspect-square"
            />
            <div className="leading-relaxed space-y-4">
              <h1 className="text-xl md:text-2xl lg:text-3xl font-semibold">Vetted, Insured & Genuine Experts</h1>
              <p>
                Your safety and service quality are our top priorities. Every professional on BIGRIYO is thoroughly
                vetted, insured, and evaluated for their specific expertise. Whether it's plumbing, electrical work,
                appliance repair, or specialized maintenance, you receive trustworthy and high-quality service every
                time.
              </p>
            </div>
          </div>

          {/* SECTION 3 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <Image
              height={800}
              width={800}
              src="/why/3.webp"
              alt="Smart Matching Platform"
              className="w-full h-auto object-cover rounded-xl aspect-square md:order-2"
            />
            <div className="leading-relaxed space-y-4 md:order-1">
              <h1 className="text-xl md:text-2xl lg:text-3xl font-semibold">Smart AI Matching; Effortless Hiring</h1>
              <p>
                Our technology-driven platform utilizes Artificial Intelligence (AI) to intelligently match your
                specific repair requirements with service providers based on location, availability, and domain
                expertise. Finding and booking the right help has never been quicker or more transparent.
              </p>
            </div>
          </div>

          {/* SECTION 4 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <Image
              height={800}
              width={800}
              src="/why/4.webp"
              alt="Empowering Service Professionals"
              className="w-full h-auto object-cover rounded-xl aspect-square"
            />
            <div className="leading-relaxed space-y-4">
              <h1 className="text-xl md:text-2xl lg:text-3xl font-semibold">
                Empowering Professionals, Serving Communities
              </h1>
              <p>
                BIGRIYO isn't just about fixing things; it's about creating sustainable opportunities for skilled
                technicians by connecting them directly with genuine customer demand. We continue to innovate and expand
                across Kathmandu to deliver trusted, efficient, and professional repair experiences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default WhyUs;
