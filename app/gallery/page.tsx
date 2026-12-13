import GalleryClient from "@/components/gallery/GalleryClient";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";
import Suggestion from "@/components/ui/Suggestion";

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

        <Suggestion
          heading="Ready to Book Something?"
          desc="BIGRIYO provides a wide collection of repairing services that you can book from your home with ease. We are also offering fair discounts."
          href="/bigriyo"
          action="View Services"
        />
      </div>
    </>
  );
};

export default Gallery;
