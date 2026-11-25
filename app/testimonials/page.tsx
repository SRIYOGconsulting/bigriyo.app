import TestimonialItem from "@/components/testimonials/TestimonialItem";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { testimonials } from "@/data";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Testimonials | BIGRIYO",
  description: "Get to know what others say about BIGRIYO."
};

const Testimonials = () => {
  return (
    <>
      <Ribbon name="Testimonials" showFontSize={true} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="What Our Community Says"
          subHeading="Read the individual experiences some of our clients had with BIGRIYO & our services."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((item) => (
            <TestimonialItem key={item.id} testimonial={item} />
          ))}
        </div>
      </div>
    </>
  );
};

export default Testimonials;
