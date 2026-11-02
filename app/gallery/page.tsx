import GalleryClient from "@/components/gallery/GalleryClient";
import Heading from "@/components/ui/Heading";
import Ribbon from "@/components/ui/Ribbon";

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
          heading="Discover Our Highlights & Services"
          subHeading="Specialized Repair and Maintenance Solutions"
        />
        <GalleryClient />
      </div>
    </>
  );
};

export default Gallery;
