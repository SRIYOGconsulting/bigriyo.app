import type { Metadata } from "next";
import { blogs } from "@/data";
import BlogItem from "@/components/blogs/BlogItem";
import Heading from "@/components/ui/Heading";

export const metadata: Metadata = {
  title: "Our Blogs | BIGRIYO",
  description: "Browse our complete list of blogs."
};

const Blogs = () => {
  return (
    <section className="my-4 lg:my-12">
      <Heading
        heading="Tech Insights & Repair Guides"
        subHeading="Expert maintenance tips, hardware advice, and news from Kathmandu’s trusted repair service center."
      />

      {/* Blog Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
        {blogs.map((blog) => (
          <BlogItem key={blog.id} blog={blog} />
        ))}
      </div>
    </section>
  );
};

export default Blogs;
