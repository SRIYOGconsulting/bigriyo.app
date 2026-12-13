import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { sectionsData } from "@/constants";
import { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Our Vision | BIGRIYO",
  description: "Get to know the mission and vision of BIGRIYO."
};

interface VmgoSectionProps {
  title: string;
  items: string[];
  imageSrc: string;
  imageAlt: string;
  imageOnLeft: boolean;
}

const VmgoSection: React.FC<VmgoSectionProps> = ({ title, items, imageSrc, imageAlt, imageOnLeft = true }) => {
  const imageContainer = (
    <div className="relative w-56 h-56 rounded-xl hidden lg:flex items-center justify-center shrink-0 bg-secondary/50 border-2 border-secondary/20">
      <Image fill src={imageSrc} alt={imageAlt} sizes="224px" className="object-contain p-8" />
    </div>
  );

  const contentContainer = (
    <div className="p-4 lg:p-8 rounded-xl bg-card w-full">
      <h2 className="text-center lg:text-left text-xl lg:text-2xl font-bold mb-2 lg:mb-4">{title}</h2>
      <div className="text-sm md:text-md leading-relaxed space-y-2">
        {items.map((item, index) => (
          <p key={index}>{item}</p>
        ))}
      </div>
    </div>
  );

  return (
    <section className="flex items-center justify-between gap-12">
      {imageOnLeft ? (
        <>
          {imageContainer}
          {contentContainer}
        </>
      ) : (
        <>
          {contentContainer}
          {imageContainer}
        </>
      )}
    </section>
  );
};

const Vmgo = () => {
  return (
    <>
      <Ribbon name="VMGO" showFontSize={false} />
      <div className="max-w-7xl mx-auto my-4 lg:my-12 px-4 lg:px-0">
        <Heading
          heading="Our Mission & Vision"
          subHeading="Learn what drives BIGRIYO forward every day. Explore the core values, goals, and long-term vision shaping our journey."
        />

        <div className="space-y-6 lg:space-y-12">
          {sectionsData.map((section, idx) => (
            <VmgoSection
              key={idx}
              title={section.title}
              items={section.items}
              imageSrc={section.imageSrc}
              imageAlt={section.imageAlt}
              imageOnLeft={section.imageOnLeft}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default Vmgo;
