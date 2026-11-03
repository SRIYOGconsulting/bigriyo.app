import FeedbackForm from "@/components/feedback/FeedbackForm";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Feedback | BIGRIYO",
  description: "Share your experience with our services."
};

const Feedback = () => {
  return (
    <>
      <Ribbon name="Feedback" showFontSize={false} />
      <div className="max-w-7xl mx-auto min-h-screen my-4 lg:my-12 px-4 lg:px-0">
        <Heading
          heading="Your Feedback & Suggestions"
          subHeading="Please share your experience with our services. Your feedback helps us improve and design better solutions."
        />
        <FeedbackForm />
      </div>
    </>
  );
};

export default Feedback;
