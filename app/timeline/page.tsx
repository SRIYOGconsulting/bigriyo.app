import { events } from "@/data";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Timeline | BIGRIYO",
  description: "Get to know our timeline of majors events of BIGRIYO."
};

const Timeline = () => {
  return (
    <>
      <Ribbon name="Timeline" showFontSize={false} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <div className="mb-6 md:mb-12 font-semibold text-center">
          <p className="text-lg md:text-xl text-muted-foreground">Our Origin & Journey</p>
          <p className="hidden md:block text-3xl">Know How BIGRIYO Repairing Services Came To Be</p>
        </div>

        <div className="relative space-y-8">
          {/* Vertical Center Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 md:-translate-x-1/2 w-0.5 bg-secondary rounded-full"></div>
          {events.map((event, index) => (
            <div key={index} className="relative flex items-center">
              {/* Timeline dot */}
              <div className="absolute -left-1 md:left-1/2 md:-translate-x-1/2 w-2.5 h-2.5 rounded-full bg-foreground"></div>

              {/* Card */}
              <div
                className={`w-full md:w-1/2 px-4 md:px-0 ${index % 2 === 0 ? "md:pr-12 md:mr-auto" : "md:pl-12 md:ml-auto"}`}>
                <div className="rounded-xl bg-card text-card-foreground shadow-lg p-4 hover:shadow-xl">
                  <h3 className="flex items-center justify-between">
                    <span className="text-lg md:text-xl font-bold">{event.title}</span>
                    <span className="text-sm font-semibold text-muted-foreground">{event.year}</span>
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{event.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Timeline;
