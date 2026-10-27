import GalleryClient from "@/components/gallery/GalleryClient";
import Ribbon from "@/components/ui/Ribbon";

export const metadata = {
  title: "Our Gallery | BIGRIYO",
  description: "Explore our featured, all-time favorite, and latest services."
};

const Gallery = () => {
  return (
    <>
      <Ribbon name="Gallery" showFontSize={false} />
      <div className="max-w-7xl mx-auto my-4 md:my-12 font-semibold text-center">
        <p className="text-lg md:text-xl text-muted-foreground">Discover Our Highlights & Services</p>
        <p className="hidden md:block text-3xl">Specialized Repair and Maintenance Solutions</p>
      </div>
      <GalleryClient />
    </>
  );
};

export default Gallery;
