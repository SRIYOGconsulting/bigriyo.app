import { downloadsData } from "@/constants";
import DownloadBtn from "@/components/download/DownloadBtn";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";
import Heading from "@/components/ui/Heading";
import PreviewBtn from "@/components/download/PreviewBtn";

export const metadata: Metadata = {
  title: "Downloads | BIGRIYO",
  description: "Download digital products from BIGRIYO."
};

const Download = () => {
  return (
    <>
      <Ribbon name="Downloads" showFontSize={false} />
      <div className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12">
        <Heading
          heading="Our Products"
          subHeading="Discover and download specialized templates and products offered by SRIYOG."
        />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {downloadsData.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between gap-6 bg-card rounded-xl border-2 border-border p-4 transition-shadow duration-200 hover:shadow-md">
              <div className="flex justify-between gap-4">
                <h3 className="font-medium text-base md:text-lg leading-snug">{item.title}</h3>
                <span className="text-xs text-muted-foreground">{item.publishedDate}</span>
              </div>
              <div className="text-sm space-y-2">
                <p className="font-medium">
                  Size: <span className="text-muted-foreground">{item.size}</span>
                </p>
                <p className="font-medium">
                  Type: <span className="text-muted-foreground">{item.type}</span>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <PreviewBtn item={item} />
                <DownloadBtn item={item} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Download;
