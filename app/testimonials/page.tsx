import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import { testimonials } from "@/data";
import { Metadata } from "next";
import Image from "next/image";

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
          subHeading="Real stories from the people who trust BIGRIYO every day. Discover how our services make a difference in their lives."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="relative h-full flex flex-col items-center p-4 border-2 border-border rounded-2xl shadow-sm transition-shadow duration-300 hover:shadow-lg">
              <span className="absolute top-4 left-4 text-4xl text-secondary font-bold font-serif">“</span>
              <div className="relative w-48 h-48 rounded-full overflow-hidden shrink-0 mb-2 mt-4">
                <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 144px, 144px"
                />
              </div>
              <h3 className="font-semibold truncate">{testimonial.name}</h3>
              <p className="text-sm text-muted-foreground truncate">{testimonial.location}</p>
              <p className="leading-relaxed text-center mt-4">{testimonial.testimonial}</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Testimonials;
