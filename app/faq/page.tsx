import { faqs } from "@/data";
import Ribbon from "@/components/ui/Ribbon";
import FaqList from "@/components/faq/FaqList";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQs | BIGRIYO",
  description: "Browse the frequently asked questions on BIGRIYO."
};

const Faq = () => {
  return (
    <>
      <Ribbon name="FAQ" showFontSize={true} />
      <div className="max-w-7xl mx-auto my-4 md:my-12 font-semibold text-center">
        <p className="text-lg md:text-xl text-muted-foreground">Browse Frequently Asked Questions</p>
        <p className="hidden md:block text-3xl">Your Query Might Have Already Been Answered</p>
      </div>
      <FaqList faqs={faqs} />
    </>
  );
};

export default Faq;
