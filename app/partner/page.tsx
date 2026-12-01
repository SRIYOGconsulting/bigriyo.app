import PartnershipForm from "@/components/partner/PartnershipForm";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partnership | BIGRIYO",
  description: "Join our partnership program and realize full benefits."
};

const Partner = () => {
  return (
    <>
      <Ribbon name="Partnership" showFontSize={false} />
      <div className="max-w-7xl mx-auto min-h-screen my-4 lg:my-12 px-4 lg:px-0">
        <Heading
          heading="Join Our Partnership"
          subHeading="Become a partner and gain exclusive access to tools, support, and shared revenue opportunities."
        />
        <PartnershipForm />
      </div>
    </>
  );
};

export default Partner;
