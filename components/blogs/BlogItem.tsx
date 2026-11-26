import type { Blog } from "@/types";
import Image from "next/image";
import Link from "next/link";

interface BlogItemProps {
  blog: Blog;
}

const BlogItem: React.FC<BlogItemProps> = ({ blog }) => (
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
);

export default BlogItem;
