import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { blogs } from "@/data";
import ClapButton from "@/components/ui/ClapButton";
import Image from "next/image";
import Link from "next/link";

interface BlogDetailProps {
  params: Promise<{ slug: string }>;
}

function getBlogBySlug(slug: string) {
  return blogs.find((b) => b.slug === slug) || null;
}

export async function generateStaticParams() {
  return blogs.map((blog) => ({
    slug: blog.slug
  }));
}

export async function generateMetadata({ params }: BlogDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) return { title: "Blog Not Found" };

  return {
    title: `${blog.title} | BIGRIYO Blog`,
    description: blog.summary
  };
}

const BlogDetails = async ({ params }: BlogDetailProps) => {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) notFound();

  return (
    <div className="mb-4 lg:mb-12">
      {/* Banner / Hero Section */}
      <div className="relative left-[50%] right-[50%] -mx-[50vw] flex min-h-[360px] w-screen items-end overflow-hidden bg-muted">
        <Image src={blog.image} alt={blog.title} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30" />
        <div className="container relative z-10 max-w-7xl mx-auto px-4 lg:px-0 pb-12">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
            <Link href="/blogs" className="transition-colors hover:text-primary-foreground">
              Blogs
            </Link>
            <span>/</span>
            <span className="font-medium text-primary-foreground">{blog.category}</span>
          </nav>

          <div className="max-w-3xl text-primary-foreground mt-4">
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight">{blog.title}</h1>
            <div className="flex flex-wrap items-center gap-6 text-sm opacity-90 mt-4 mb-8">
              <div className="flex items-center gap-2">
                <Image width={16} height={16} src="/icons/user.svg" alt="user" />
                <span>{blog.author}</span>
              </div>
              <div className="flex items-center gap-2">
                <Image width={16} height={16} src="/icons/calendar.svg" alt="published-date" />
                <time dateTime={blog.published_date}>
                  {new Date(blog.published_date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric"
                  })}
                </time>
              </div>
            </div>
            <Link
              href={`/book?repair=${blog.repair}`}
              className="px-5 py-3 bg-primary text-primary-foreground font-semibold rounded-md transition-colors duration-250 hover:bg-secondary hover:text-secondary-foreground">
              Book Appointment
            </Link>
          </div>
        </div>
      </div>

      <section className="mt-8 space-y-2">
        <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
        <p className="leading-relaxed text-muted-foreground">{blog.summary}</p>
      </section>

      <hr className="my-8 border-border" />

      <article className="space-y-8">
        {blog.content?.map((section, idx) => (
          <section key={idx} className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">{section.heading}</h2>
            {section.paragraphs.map((paragraph, pIdx) => (
              <p key={pIdx} className="text-base leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </section>
        ))}
      </article>

      <hr className="my-8 border-border" />

      <section>
        <h3 className="text-xl font-bold tracking-tight text-foreground">Related Topics</h3>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {blog.tags.map((tag, idx) => (
            <li
              key={idx}
              className="flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium shadow-sm text-foreground">
              <span>{tag}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="flex items-center justify-between gap-4 w-full mt-12">
        <Link href="/blogs" className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline">
          &lt;- Back to all blogs
        </Link>
        <ClapButton />
      </div>
    </div>
  );
};

export default BlogDetails;
