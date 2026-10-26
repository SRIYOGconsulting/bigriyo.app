import FeedbackForm from "@/components/feedback/FeedbackForm";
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
      <div className="max-w-7xl mx-auto min-h-screen py-4 md:py-12 px-4 lg:px-0">
        <div className="mb-4 md:mb-8 font-semibold text-center">
          <p className="text-xl text-muted-foreground">Your feedback helps us improve</p>
          <p className="hidden md:block text-3xl">Please share your experience with our services</p>
        </div>
        <div className="rounded-2xl p-4 md:p-8 lg:p-16 border-2 border-border shadow-md">
          <div className="mb-6 pb-6 border-b border-border">
            <h1 className="text-xl md:text-3xl font-bold tracking-tight text-foreground">BIGRIYO Repairing Services</h1>
            <p className="mt-2 text-sm text-muted-foreground">User Feedback Form</p>
          </div>
          <FeedbackForm />
        </div>
      </div>
    </>
  );
};

export default Feedback;
