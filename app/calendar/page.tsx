import { Metadata } from "next";
import CalendarClient from "@/components/calendar/CalendarClient";
import Ribbon from "@/components/ui/Ribbon";
import Heading from "@/components/ui/Heading";

export const metadata: Metadata = {
  title: "Our Calendar | BIGRIYO",
  description: "Get to know important days for the world and BIGRIYO."
};

const Calendar = () => {
  return (
    <>
      <Ribbon name="Calendar" showFontSize={false} />
      <div className="max-w-7xl mx-auto my-4 lg:my-12 px-4 lg:px-0 transition-colors">
        <Heading
          heading="Our Curated Calendar"
          subHeading="Get to know important days for the world and BIGRIYO. Plan your booking accordingly."
        />
        <CalendarClient />
      </div>
    </>
  );
};

export default Calendar;
