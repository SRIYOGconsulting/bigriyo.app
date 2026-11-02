import InternshipForm from "@/components/internship/InternshipForm";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Internship | BIGRIYO",
  description: "Join the internship opportunities at BIGRIYO."
};

const Internship = () => {
  return (
    <>
      <Ribbon name="Internship" showFontSize={false} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="Our Internship Program"
          subHeading="Looking for an internship? Explore and apply for internship opportunities on various tech stacks."
        />
        <InternshipForm />
      </div>
    </>
  );
};

export default Internship;
