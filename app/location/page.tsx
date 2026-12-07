import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { ENV } from "@/constants";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Location | BIGRIYO",
  description:
    "Find the central office location, directions, business hours, and contact details for BIGRIYO and SRIYOG Consulting."
};

const Location = () => {
  return (
    <>
      <Ribbon name="Location" showFontSize={false} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-6 lg:my-12">
        <Heading
          heading="Our Location"
          subHeading="Visit the central office of BIGRIYO and our parent company, SRIYOG Consulting. Our team is available for consultations and inquiries."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 lg:gap-6">
          <div className="flex flex-col justify-between gap-4 bg-card text-card-foreground border border-border rounded-md p-6 shadow-sm">
            <div className="space-y-3 border-l-2 border-secondary pl-4">
              <h3 className="font-semibold text-sm">Central Office</h3>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0">
                <p className="text-muted-foreground">Kamalpokhari,</p>
                <p className="text-muted-foreground">Kathmandu 44600</p>
              </div>
            </div>
            <Link
              href={ENV.site.location.direction}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs leading-relaxed text-primary hover:text-secondary transition-colors">
              <span>Get Directions</span>
            </Link>
          </div>

          <div className="flex flex-col justify-between gap-4 bg-card text-card-foreground border border-border rounded-md p-6 shadow-sm">
            <div className="space-y-3 border-l-2 border-secondary pl-4">
              <h3 className="font-semibold text-sm">Business Hours</h3>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0">
                <p className="text-muted-foreground">Sunday – Friday:</p>
                <p className="text-muted-foreground">10:00 AM – 6:00 PM</p>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Public holidays follow the Nepal Government calendar.
            </p>
          </div>

          <div className="flex flex-col justify-between gap-4 bg-card text-card-foreground border border-border rounded-md p-6 shadow-sm">
            <div className="space-y-3 border-l-2 border-secondary pl-4">
              <h3 className="font-semibold text-sm">Direct Contact</h3>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0">
                <Link
                  href="mailto:info@sriyog.com"
                  className="text-muted-foreground hover:text-secondary transition-colors">
                  info@sriyog.com
                </Link>
                <Link
                  href="tel:+9779852024365"
                  className="text-muted-foreground hover:text-secondary transition-colors">
                  +977-9852024365
                </Link>
              </div>
            </div>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Call ahead to confirm department availability.
            </p>
          </div>
        </div>

        <div className="space-y-4 my-4 lg:my-12">
          <p className="md:text-lg font-medium text-center text-muted-foreground mb-4">
            Find BIGRIYO & SRIYOG Consulting on the map and plan your visit.
          </p>
          <div className="w-full h-96 md:h-150 rounded-md overflow-hidden shadow-md border-2 border-border">
            <iframe
              src={ENV.site.location.url}
              width="100%"
              height="100%"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="BIGRIYO & SRIYOG Consulting Location"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            BIGRIYO operates alongside its parent organization,
            <strong> SRIYOG Consulting</strong>, sharing the same central reception desk.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4 border border-border rounded-md p-6 lg:p-8">
            <div className="flex items-center gap-2 font-semibold">
              <h3>Nearby Landmarks</h3>
            </div>
            <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
              <li>200 meters east of Kamalpokhari Chowk</li>
              <li>3rd Floor, SRIYOG Consulting Premises</li>
            </ul>
          </div>
          <div className="space-y-4 border border-border rounded-md p-6 lg:p-8">
            <div className="flex items-center gap-2 font-semibold">
              <h3>Parking & Premises</h3>
            </div>
            <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
              <li>Accessible via Kamalpokhari and Putalisadak public transit routes.</li>
              <li>Two-wheeler and limited four-wheeler parking is available on-site.</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-6 mt-8 rounded-lg bg-secondary text-secondary-foreground">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-semibold">Planning an In-person Visit?</h3>
            <p className="text-sm md:text-base leading-relaxed">
              Schedule a meeting in advance so our team is ready for you. You may also visit the calendar page and plan
              accordingly.
            </p>
          </div>

          <Link
            href="/contact"
            className="shrink-0 border md:border-2 md:font-semibold px-4 py-2 rounded-3xl text-sm hover:bg-primary hover:border-primary">
            Contact Team
          </Link>
        </div>
      </div>
    </>
  );
};

export default Location;
