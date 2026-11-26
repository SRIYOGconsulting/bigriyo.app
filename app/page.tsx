import { testimonials } from "@/data/testimonial";
import { features, partners } from "@/constants";
import TestimonialItem from "@/components/testimonials/TestimonialItem";
import ServiceItem from "@/components/bigriyo/ServiceItem";
import HeroBackground from "@/components/home/HeroBackground";
import BlogItem from "@/components/blogs/BlogItem";
import Image from "next/image";
import Link from "next/link";
import { blogs, serviceList } from "@/data";

const Home = () => {
  return (
    <>
      <section className="relative w-full min-h-100 md:min-h-150 lg:min-h-200 flex flex-col justify-center overflow-hidden">
        <HeroBackground />
        <div className="max-w-7xl mx-auto w-full h-full flex-1 flex flex-col justify-center items-start px-4 lg:px-0 py-20 z-10">
          <div className="text-secondary-foreground lg:w-4/5 leading-relaxed">
            <h1 className="font-bold lg:tracking-widest mb-2">
              <span className="text-2xl md:text-4xl">BIGRIYO</span>
              <span className="text-xl md:text-4xl"> Repairing Services</span>
            </h1>
            <h3 className="md:hidden text-md">
              Our platform is dedicated to providing professional repairing services in Kathmandu, Nepal & Beyond.
            </h3>
            <h3 className="hidden md:block lg:tracking-wider lg:opacity-90">
              Our platform is dedicated to providing professional, reliable, genuine, insured, and vetted repair
              services through a smart and technology-driven approach. We connect customers with service professionals
              based on their expertise, service area, availability, and the specific nature of the repair or maintenance
              requirement.
            </h3>
            <div className="flex flex-wrap gap-4 font-semibold mt-6">
              <Link
                href="/about"
                className="cursor-pointer border-2 py-2 px-4 md:px-6 text-sm md:text-base rounded-md text-secondary-foreground bg-secondary border-secondary hover:bg-transparent hover:border-secondary-foreground transition-all duration-250">
                About Us
              </Link>
              <Link
                href="/book"
                className="cursor-pointer border-2 py-2 px-4 md:px-6 text-sm md:text-base rounded-md text-secondary-foreground bg-secondary border-secondary hover:bg-transparent hover:border-secondary-foreground transition-all duration-250">
                Book a Service
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 lg:px-0">
        <section className="my-12 md:my-24">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-4 md:mb-12">Why Us?</h2>
          <div className="max-w-7xl mx-auto px-4 lg:px-0 grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
            {features.map((feature) => (
              <div
                key={feature.id}
                className="flex md:flex-col items-center gap-4 p-4 bg-card text-card-foreground border border-border rounded-xl hover:shadow-md transition-shadow duration-250">
                <Image
                  src={feature.icon}
                  alt={feature.title}
                  width={48}
                  height={48}
                  className="bg-secondary/80 p-2 md:p-4 rounded-lg w-12 h-12 md:w-16 md:h-16 object-contain"
                />
                <div className="md:text-center space-y-1">
                  <h3 className="text-md md:text-xl font-semibold">{feature.title}</h3>
                  <p className="text-xs md:text-sm text-muted-foreground">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 md:mt-12 flex justify-center">
            <Link
              href="/why"
              className="rounded-lg bg-secondary border-2 border-border px-6 py-3 text-sm font-semibold text-secondary-foreground shadow-md transition-colors hover:bg-secondary/90">
              View Why Us
            </Link>
          </div>
        </section>

        <section className="my-12 md:my-24">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-4 md:mb-12">Top Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 [&>*:last-child]:hidden lg:[&>*:last-child]:block">
            {serviceList[1].services.slice(0, 3).map((service) => (
              <ServiceItem key={service.slug} service={service} />
            ))}
          </div>
          <div className="mt-6 md:mt-12 flex justify-center">
            <Link
              href="/bigriyo"
              className="rounded-lg bg-secondary border-2 border-border px-6 py-3 text-sm font-semibold text-secondary-foreground shadow-md transition-colors hover:bg-secondary/90">
              View All Repair Services
            </Link>
          </div>
        </section>

        <section className="my-12 md:my-24">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-4 md:mb-12">Happy Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 [&>*:last-child]:hidden lg:[&>*:last-child]:flex">
            {testimonials.slice(0, 3).map((testimonial) => (
              <TestimonialItem key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
          <div className="mt-6 md:mt-12 flex justify-center">
            <Link
              href="/testimonials"
              className="rounded-lg bg-secondary border-2 border-border px-6 py-3 text-sm font-semibold text-secondary-foreground shadow-md transition-colors hover:bg-secondary/90">
              View All Testimonials
            </Link>
          </div>
        </section>

        <section className="my-12 md:my-24">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-4 md:mb-12">Latest Blogs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 [&>*:last-child]:hidden lg:[&>*:last-child]:flex">
            {blogs.slice(0, 3).map((blog) => (
              <BlogItem key={blog.id} blog={blog} />
            ))}
          </div>
          <div className="mt-6 md:mt-12 flex justify-center">
            <Link
              href="/blogs"
              className="rounded-lg bg-secondary border-2 border-border px-6 py-3 text-sm font-semibold text-secondary-foreground shadow-md transition-colors hover:bg-secondary/90">
              View All Blogs
            </Link>
          </div>
        </section>

        <section className="my-12 md:my-24">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-center mb-4 md:mb-12">Our Partners</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 md:[&>*:last-child]:hidden lg:[&>*:last-child]:flex lg:grid-cols-4 gap-2 md:gap-4">
            {partners.map((partner) => (
              <div
                key={partner.id}
                className="flex items-center justify-center relative group bg-card text-card-foreground border border-border rounded-2xl p-6 overflow-hidden cursor-pointer aspect-square">
                <div className="flex items-center justify-center transition-opacity duration-500 opacity-100 group-hover:opacity-0">
                  <Image
                    width={144}
                    height={144}
                    src={partner.image}
                    alt={partner.name}
                    loading="lazy"
                    className="object-contain aspect-square mx-auto"
                  />
                </div>
                <div className="absolute inset-0 p-6 flex flex-col justify-center transition-all duration-500 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-6">
                  <span className="text-secondary text-3xl font-bold leading-none">"</span>
                  <p className="text-sm leading-relaxed break-words hyphens-auto max-w-full overflow-y-auto">
                    {partner.comment}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 md:mt-12">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-6 rounded-lg bg-secondary text-secondary-foreground">
              <div className="space-y-2 text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-semibold">BIGRIYO Mobile App</h3>
                <p className="text-sm md:text-base leading-relaxed">
                  BIGRIYO is now available on the Google Play Store as well as the App Store, providing the same
                  services with even more ease as a mobile application.
                </p>
              </div>
              <Link
                href="https://play.google.com/store/apps"
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 border md:border-2 md:font-semibold px-4 py-2 rounded-3xl text-sm hover:bg-primary hover:border-primary">
                Download Now
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Home;
