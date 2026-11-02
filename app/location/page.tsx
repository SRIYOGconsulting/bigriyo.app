import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { ENV } from "@/constants";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Location | BIGRIYO",
  description: "Get to know the central location of BIGRIYO."
};

const Location = () => {
  return (
    <div>
      <Ribbon name="Location" showFontSize={false} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="Find Us Here"
          subHeading="The image below displays the central location of BIGRIYO and its parent company SRIYOG Consulting."
        />
        <div className="w-full h-96 md:h-[600px] rounded-sm overflow-hidden shadow-md">
          <iframe
            src={ENV.site.location.url}
            width="100%"
            height="100%"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="SRIYOG Location"></iframe>
        </div>
      </div>
    </div>
  );
};

export default Location;
