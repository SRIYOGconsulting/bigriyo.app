import ApplicationForm from "@/components/application/ApplicationForm";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Application | BIGRIYO",
  description: "Share your experience with our services."
};

const Application = () => {
  return (
    <>
      <Ribbon name="Application" showFontSize={false} />
      <div className="max-w-7xl mx-auto my-4 lg:my-12 px-4 lg:px-0">
        <Heading
          heading="Job Application"
          subHeading="Share your experience and qualifications to join our team and register as a professional."
        />
        <ApplicationForm />
      </div>
    </>
  );
};

export default Application;
