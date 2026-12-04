import { randomBlogs, randomServices, randomTestimonials } from "@/lib";
import { features, partners } from "@/constants";
import Image from "next/image";
import Link from "next/link";

const Home = () => {
  const services = randomServices(9);
  const testimonials = randomTestimonials(6);
  const [featuredBlog, ...restBlogs] = randomBlogs(3);

  return (
    <>
      <section className="relative w-full min-h-100 md:min-h-150 lg:min-h-200 flex flex-col justify-center overflow-hidden">
        <div className="absolute inset-0 z-10 overflow-hidden">
          <div className="absolute inset-0">
            <Image src="/home/hero.webp" alt="BIGRIYO" fill className="object-cover" sizes="100vw" priority />
            <div className="absolute inset-0 bg-black/50 dark:bg-black/70 transition-colors" />
          </div>
        </div>
        <div className="max-w-7xl mx-auto w-full h-full flex-1 flex flex-col justify-center items-start px-4 lg:px-0 py-20 z-10">
          <div className="text-secondary-foreground lg:w-4/5 leading-relaxed">
            <h1 className="inline-flex px-3 py-1 font-bold text-md md:text-xl border-2 border-secondary/30 bg-secondary/80 text-secondary-foreground rounded-full">
              BIGRIYO
            </h1>
            <h3 className="md:hidden font-bold text-3xl mt-2 mb-4">
              Professional Repairing Services in Kathmandu & Beyond!
            </h3>
            <h3 className="hidden md:block font-bold text-4xl mt-2 mb-4 lg:w-2/3">
              <p>Professional Repairing Services in</p>
              <p>Kathmandu & Beyond!</p>
            </h3>
            <p className="hidden md:block opacity-90">
              Our platform is dedicated to providing professional, reliable, genuine, insured, and vetted repair
              services through a smart and technology-driven approach. We connect customers with service professionals
              based on their expertise, service area, availability, and the specific nature of the repair or maintenance
              requirement.
            </p>
            <div className="flex flex-wrap gap-4 font-semibold mt-6">
              <Link
                href="/about"
                className="cursor-pointer border-2 py-2 px-4 md:px-6 text-sm md:text-base rounded-md text-secondary-foreground border-secondary bg-secondary hover:bg-transparent hover:border-secondary-foreground transition-colors duration-250">
                About Us
              </Link>
              <Link
                href="/book"
                className="cursor-pointer border-2 py-2 px-4 md:px-6 text-sm md:text-base rounded-md text-secondary-foreground border-secondary hover:bg-secondary transition-colors duration-250">
                Book a Service
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 lg:px-0">
        <section className="my-12 md:my-24 overflow-hidden">
          <h2 className="text-xl md:text-4xl text-5xl font-bold text-center mb-4">Explore Our Services</h2>
          <p className="md:text-lg font-medium text-center text-muted-foreground mb-4 md:mb-12">
            Comprehensive repair, maintenance, and tailored solutions across the sectors we serve.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4 lg:gap-6">
            {services.map((service, index) => (
              <Link
                key={service.slug}
                href={`/bigriyo/${service.slug}`}
                className={`${index >= 4 ? (index >= 6 ? "hidden lg:block" : "hidden md:block") : ""} group relative w-full h-24 md:h-32 shrink-0 overflow-hidden rounded border-2 border-border rounded-md transition-colors hover:border-secondary duration-300`}>
                <Image
                  fill
                  src={service.image}
                  alt={service.name}
                  sizes="(max-width: 768px) 144px, 416px"
                  className="object-cover"
                />
                <p className="absolute inset-0 flex items-end p-4 bg-black/40 lg:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="text-primary-foreground font-medium text-sm md:text-base">{service.name}</span>
                </p>
              </Link>
            ))}
          </div>

          <div className="mt-6 md:mt-12 flex justify-center">
            <Link
              href="/bigriyo"
              className="rounded-lg bg-secondary border-2 border-border px-6 py-3 text-sm font-semibold text-secondary-foreground shadow-md transition-colors hover:bg-secondary/90">
              View All Services
            </Link>
          </div>
        </section>

        <section className="my-12 md:my-24">
          <div className="flex items-center gap-2">
            <div className="h-2 w-12 rounded-full bg-secondary/80"></div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Blog Posts</h3>
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold my-4">Latest Updates</h2>
          <p className="md:text-lg font-medium mb-4 md:mb-12">
            Ideas and perspectives on repair, maintenance and the sectors we work with.
          </p>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:grid-rows-2">
            <Link href={`/blogs/${featuredBlog.slug}`} className="flex flex-col gap-2 lg:row-span-2 lg:h-full">
              <div className="relative h-64 w-full lg:h-auto lg:flex-1 lg:min-h-[24rem] overflow-hidden">
                <Image
                  fill
                  src={featuredBlog.image}
                  alt={featuredBlog.title}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="rounded-xl object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-black/30 dark:bg-black/50 rounded-xl" />
                <div className="absolute left-4 right-4 bottom-4 text-primary-foreground">
                  <p className="text-xl lg:text-3xl font-bold mb-4 lg:mb-0">{featuredBlog.title}</p>
                  <p className="hidden lg:line-clamp-3 my-4 opacity-90">{featuredBlog.summary}</p>
                  <div className="flex flex-wrap items-center justify-between opacity-80">
                    <div className="flex items-center gap-1 md:gap-3">
                      <Image
                        width={32}
                        height={32}
                        src="/icons/user.svg"
                        alt="user"
                        className="bg-secondary rounded-full w-8 h-8 p-2"
                      />
                      <span className="text-sm">{featuredBlog.author}</span>
                      <span>•</span>
                      <span className="text-xs">{featuredBlog.published_date}</span>
                    </div>
                    <span className="text-xs bg-card text-card-foreground px-3 py-1 rounded-full">
                      {featuredBlog.time}
                    </span>
                  </div>
                </div>
              </div>
            </Link>
            {restBlogs.map((blog) => (
              <Link key={blog.id} href={`/blogs/${blog.slug}`} className="flex flex-col gap-2">
                <div className="relative h-64 w-full lg:h-60">
                  <Image
                    fill
                    src={blog.image}
                    alt={blog.title}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="rounded-xl object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-black/30 dark:bg-black/50 rounded-xl" />
                  <div className="absolute left-4 right-4 bottom-4 text-primary-foreground">
                    <p className="text-xl font-bold mb-4">{blog.title}</p>
                    <div className="flex flex-wrap items-center justify-between gap-2 opacity-80">
                      <div className="flex items-center gap-1 md:gap-3">
                        <Image
                          width={32}
                          height={32}
                          src="/icons/user.svg"
                          alt="user"
                          className="bg-secondary rounded-full w-8 h-8 p-2"
                        />
                        <span className="text-sm">{blog.author}</span>
                        <span>•</span>
                        <span className="text-xs">{blog.published_date}</span>
                      </div>
                      <span className="text-xs bg-card text-card-foreground px-3 py-1 rounded-full">{blog.time}</span>
                    </div>
                  </div>
                </div>
              </Link>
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
          <h2 className="text-3xl lg:text-5xl font-bold text-center mb-4">Why Choose Us?</h2>
          <p className="hidden md:block text-lg lg:text-lg font-bold text-center mb-12 text-muted-foreground w-4/5 mx-auto">
            Your safety and service quality are our top priorities. Every professional on BIGRIYO is thoroughly vetted,
            insured, and evaluated for their specific expertise.
          </p>
          <div className="max-w-7xl mx-auto px-4 lg:px-0 grid grid-cols-1 md:grid-cols-2 gap-2 md:gap-4">
            {features.map((feature) => (
              <Link
                key={feature.id}
                href="/why"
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
              </Link>
            ))}
          </div>
          <div className="mt-6 md:mt-12 flex justify-center">
            <Link
              href="/why"
              className="rounded-lg bg-secondary border-2 border-border px-6 py-3 text-sm font-semibold text-secondary-foreground shadow-md transition-colors hover:bg-secondary/90">
              Visit Why Us
            </Link>
          </div>
        </section>

        <section className="my-12 md:my-24">
          <div className="flex items-center gap-2">
            <div className="h-2 w-12 rounded-full bg-secondary/80"></div>
            <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">Happy Stories</h3>
          </div>
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold my-4">Latest Testimonials</h2>
          <p className="md:text-lg font-medium mb-4 md:mb-12">
            What our clients and the community says about BIGRIYO & our services.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-4">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`${index >= 3 ? "hidden md:flex" : "flex"} flex-col justify-between relative h-full border-2 border-border rounded-2xl shadow-md p-4 transition-shadow duration-300 hover:shadow-lg`}>
                <div className="text-5xl text-secondary font-bold font-serif">“</div>
                <p className="line-clamp-4 leading-relaxed text-muted-foreground mb-4">{testimonial.testimonial}</p>
                <div className="flex items-center gap-4">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden shrink-0">
                    <Image
                      src={testimonial.image}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 144px, 144px"
                    />
                  </div>
                  <div className="flex flex-col">
                    <p className="font-semibold text-md truncate">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground truncate">{testimonial.location}</p>
                  </div>
                </div>
              </div>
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
          <h2 className="text-2xl md:text-3xl lg:text-4xl text-center font-bold mb-4">Trusted Collaborators</h2>
          <p className="md:text-lg font-medium text-center text-muted-foreground mb-4 md:mb-12">
            Leading manufacturers, suppliers, and organizations we work with to deliver reliable service.
          </p>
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
          <div className="mt-6 md:mt-12 flex justify-center">
            <Link
              href="/partner"
              className="rounded-lg bg-secondary border-2 border-border px-6 py-3 text-sm font-semibold text-secondary-foreground shadow-md transition-colors hover:bg-secondary/90">
              Join Partnership
            </Link>
          </div>
          <div className="mt-12 md:mt-24">
            <div className="flex flex-col md:flex-row items-center justify-between gap-8 p-6 rounded-lg bg-secondary text-secondary-foreground">
              <div className="space-y-2 text-center md:text-left">
                <h3 className="text-xl md:text-2xl font-semibold">BIGRIYO Mobile App</h3>
                <p className="text-sm md:text-base leading-relaxed">
                  BIGRIYO is now available on the Google Play Store, providing the same services with even more ease as
                  a mobile application.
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
