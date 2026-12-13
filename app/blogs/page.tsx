import type { Metadata } from "next";
import { blogs } from "@/data";
import { Blog } from "@/types";
import Heading from "@/components/ui/Heading";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Blogs | BIGRIYO",
  description: "Browse our complete list of blogs."
};

interface FeaturedBlogProps {
  blog: Blog;
  head: boolean;
}

const FeaturedBlog: React.FC<FeaturedBlogProps> = ({ blog, head }) => {
  return (
    <section
      className={`${head ? "" : "bg-card border border-border p-4 rounded-xl"} group flex flex-col justify-between gap-4`}>
      <div className="relative h-72 lg:h-96 w-full">
        <Image
          fill
          src={blog.image}
          alt={blog.title}
          sizes={head ? "100vw" : "(max-width: 1024px) 100vw, 50vw"}
          className="object-cover rounded-xl"
        />
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className={`${head ? "md:gap-2" : "lg:gap-2"} flex items-center gap-1`}>
          <div className="flex items-center gap-1">
            <Image width={24} height={24} src="/icons/user.svg" alt="user" />
            <span className={`${head ? "md:text-base md:font-medium" : "lg:text-base lg:font-medium"} text-sm`}>
              {blog.author}
            </span>
          </div>
          <span>•</span>
          <span className="text-xs text-muted-foreground">{blog.published_date}</span>
        </div>
        <div className="flex items-center gap-1">
          <Image width={16} height={16} src="/icons/clock.svg" alt="clock" />
          <span className="text-xs text-muted-foreground">{blog.time}</span>
        </div>
      </div>

      <h2 className="text-xl font-bold leading-snug line-clamp-2">{blog.title}</h2>
      <p className={`${head ? "md:hidden" : ""} leading-relaxed text-sm`}>{blog.summary}</p>
      <p className={`${head ? "md:line-clamp-3" : ""} leading-relaxed text-sm hidden`}>
        {blog.content[0].paragraphs.join(" ")}
      </p>
      <p className="flex">
        <Link
          href={`/blogs/${blog.slug}`}
          className={`${head ? "" : "w-full"} px-3 py-2 md:px-5 md:py-3 bg-primary text-primary-foreground text-md font-semibold rounded-md transition-colors disabled:bg-muted disabled:cursor-not-allowed hover:bg-secondary hover:text-secondary-foreground`}>
          Read More -&gt;
        </Link>
      </p>
    </section>
  );
};

const Blogs = () => {
  const [headBlog, featuredFirst, featuredSecond, ...blogList] = blogs;

  return (
    <section className="my-4 lg:my-12">
      <Heading
        heading="Tech Insights & Repair Guides"
        subHeading="Expert maintenance tips, hardware advice, and news from Kathmandu’s trusted repair service center."
      />
      <FeaturedBlog blog={headBlog} head={true} />

      <h3 className="font-bold text-2xl mt-8 mb-4">Featured Blogs</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {[featuredFirst, featuredSecond].map((blog) => (
          <FeaturedBlog key={blog.id} blog={blog} head={false} />
        ))}
      </div>
      <h3 className="font-semibold uppercase text-sm mt-8 mb-4">Read More Blogs</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogList.map((blog) => (
          <Link
            key={blog.id}
            href={`/blogs/${blog.slug}`}
            className="group bg-card rounded-2xl border border-border transition-shadow duration-250 group-hover:shadow-md flex flex-col overflow-hidden">
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div className="flex items-center text-xs text-muted-foreground gap-1 mb-2">
                <Image width={16} height={16} src="/icons/calendar.svg" alt="published-date" />
                <time dateTime={blog.published_date}>{blog.published_date}</time>
              </div>
              <h2 className="text-xl font-bold leading-snug mb-4 line-clamp-2">{blog.title}</h2>
              <div className="relative w-full aspect-video overflow-hidden rounded-xl bg-muted">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover"
                />
                <div className="pointer-events-none hidden dark:block absolute inset-0 bg-black/30" />
              </div>
              <div className="flex items-center justify-between gap-2 mt-4">
                <div className="flex flex-wrap gap-2">
                  {blog.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center text-xs bg-muted text-muted-foreground px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  <Image width={16} height={16} src="/icons/clock.svg" alt="clock" />
                  <span className="text-xs text-muted-foreground">{blog.time}</span>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 bg-muted/50 text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors border-t border-border flex items-center justify-between text-xs">
              <div className="flex items-center gap-2 font-medium">
                <Image width={16} height={16} src="/icons/user.svg" alt="user" />
                {blog.author}
              </div>
              <div className="inline-flex items-center gap-1 font-semibold">Read -&gt;</div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default Blogs;
