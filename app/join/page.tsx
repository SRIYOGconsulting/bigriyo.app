import ApplicationForm from "@/components/join/ApplicationForm";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Application | BIGRIYO",
  description: "Share your experience with our services."
};

const Join = () => {
  return (
    <>
      <Ribbon name="Job Application" showFontSize={false} />
      <div className="max-w-7xl mx-auto my-4 lg:my-12 px-4 lg:px-0">
        <Heading
          heading="Join As a Professional"
          subHeading="Share your experience and qualifications to register as a professional and join our team."
        />
        <ApplicationForm />
      </div>
    </>
  );
};

export default Join;
