import { faqs } from "@/data";
import Ribbon from "@/components/ui/Ribbon";
import FaqList from "@/components/faq/FaqList";
import { Metadata } from "next";
import Heading from "@/components/ui/Heading";

export const metadata: Metadata = {
  title: "FAQs | BIGRIYO",
  description: "Browse the frequently asked questions on BIGRIYO."
};

const Faq = () => {
  return (
    <>
      <Ribbon name="FAQ" showFontSize={true} />
      <div className="max-w-7xl mx-auto my-4 lg:my-12 font-semibold text-center">
        <Heading heading="Browse Frequently Asked Questions" subHeading="Your Query Might Have Already Been Answered" />
      </div>
      <FaqList faqs={faqs} />
    </>
  );
};

export default Faq;
