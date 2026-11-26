import GalleryClient from "@/components/gallery/GalleryClient";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import Link from "next/link";

export const metadata = {
  title: "Our Gallery | BIGRIYO",
  description: "Explore our featured, all-time favorite, and latest services."
};

const Gallery = () => {
  return (
    <>
      <Ribbon name="Gallery" showFontSize={false} />
      <div className="max-w-7xl mx-auto my-4 lg:my-12 px-4 lg:px-0">
        <Heading
          heading="Our Highlights & Services"
          subHeading="Explore our curated collection of repairing projects and service collections across Nepal."
        />
        <GalleryClient />
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-6 mt-8 rounded-lg bg-secondary text-secondary-foreground">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl md:text-2xl font-semibold">Ready to Book Something?</h3>
            <p className="text-sm md:text-base leading-relaxed">
              BIGRIYO provides a wide collection of repairing services that you can book from your home with ease. We
              are also offering fair discounts.
            </p>
          </div>
          <Link
            href="/book"
            className="shrink-0 border md:border-2 md:font-semibold px-4 py-2 rounded-3xl text-sm hover:bg-primary hover:border-primary">
            Book a Service
          </Link>
        </div>
      </div>
    </>
  );
};

export default Gallery;
