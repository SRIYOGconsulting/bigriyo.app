import { featured, videos } from "@/data";
import Ribbon from "@/components/ui/Ribbon";
import { Metadata } from "next";
import Heading from "@/components/ui/Heading";

export const metadata: Metadata = {
  title: "Our Videos | BIGRIYO",
  description: "Browse our curated list of videos from BIGRIYO."
};

const Videos = () => {
  return (
    <>
      <Ribbon name="Videos" showFontSize={false} />
      <section className="max-w-7xl mx-auto px-4 lg:px-0 my-4 lg:my-12 transition-colors duration-200">
        <Heading
          heading="Repair & Maintainance Videos"
          subHeading="Watch our featured on repair and maintainance hacks and tips. Explore our social channel to watch more."
        />
        <div className="relative h-96 md:h-172 w-full overflow-hidden rounded-xl shadow-xl">
          <iframe
            className="h-full w-full rounded-xl border-0"
            src={`https://www.youtube.com/embed/${featured.youtubeId}`}
            title={featured.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        <h2 className="mt-8 mb-4 text-center text-xl md:text-2xl font-semibold">Featured Videos</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((video) => (
            <div
              key={video.id}
              className="flex flex-col overflow-hidden rounded-lg bg-card p-2 shadow-md transition-shadow hover:shadow-lg">
              <div className="relative h-50 w-full overflow-hidden rounded-lg">
                <iframe
                  className="h-full w-full rounded-lg border-0"
                  src={`https://www.youtube.com/embed/${video.youtubeId}`}
                  title={video.title}
                  allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="mt-2 flex flex-1 flex-col justify-between">
                <p className="w-full text-start font-semibold text-card-foreground">{video.title}</p>
                <span className="mt-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  {video.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Videos;
