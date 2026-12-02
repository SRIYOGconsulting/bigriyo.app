import type { Metadata } from "next";
import { serviceCategories } from "@/data";
import ServiceSearchBar from "@/components/bigriyo/SerachBar";
import Image from "next/image";
import Heading from "@/components/ui/Heading";
import { filterServices } from "@/lib";
import type { Service } from "@/types";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Services | Service Catalog",
  description: "Browse our complete list of home, appliance, IT, and maintenance repair services."
};

interface ServiceItemProps {
  service: Service;
}

const ServiceItem: React.FC<ServiceItemProps> = ({ service }) => {
  return (
    <div className="group flex flex-col p-4 justify-between rounded-xl border border-border bg-card transition-shadow duration-250 hover:shadow-md">
      <div className="relative h-80 w-full overflow-hidden rounded-lg">
        <Image
          src={service.image}
          alt={service.name}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover"
        />
        <div className="pointer-events-none hidden dark:block absolute inset-0 bg-black/30" />
      </div>
      <div className="my-4">
        <h3 className="text-lg font-semibold">{service.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{service.shortDesc}</p>
      </div>
      <div className="flex items-center justify-between text-center text-sm gap-4 font-medium">
        <Link
          href={`/book?repair=${service.slug}`}
          className="w-full p-2 md:px-6 rounded-lg border-2 border-secondary cursor-pointer transition-colors duration-250 bg-secondary text-secondary-foreground hover:bg-transparent hover:text-secondary dark:hover:text-secondary-foreground">
          Book Service
        </Link>
        <Link
          href={`/bigriyo/${service.slug}`}
          className="w-full p-2 md:px-6 rounded-lg border-2 border-secondary cursor-pointer transition-colors duration-250 text-secondary dark:text-secondary-foreground hover:text-secondary-foreground hover:bg-secondary">
          Browse More
        </Link>
      </div>
    </div>
  );
};

interface ServicesProps {
  searchParams: Promise<{ query?: string }>;
}

const Services = async ({ searchParams }: ServicesProps) => {
  const query = ((await searchParams).query || "").trim().toLowerCase();
  const results = filterServices(query);

  return (
    <div className="my-4 lg:my-12">
      <ServiceSearchBar initialQuery={query} />
      {query ? (
        <>
          {results.length === 0 ? (
            <div className="text-center px-4 py-16 mt-4 lg:mt-12 rounded-2xl border border-dashed border-border">
              <Image width={32} height={32} src="/icons/search.svg" alt="search" className="mx-auto" />
              <h3 className="text-md lg:text-lg font-medium text-muted-foreground mt-2 mb-4">No services found.</h3>
              <p className="text-muted-foreground text-sm">We couldn't find anything matching "{query}".</p>
              <p className="text-muted-foreground text-sm">
                Try checking for spelling errors or searching a broader term.
              </p>
            </div>
          ) : (
            <>
              <Heading
                heading={`Found ${results.length} Service${results.length !== 1 ? "s" : ""}`}
                subHeading={`Browse our filtered collection of specialized repair and maintenance solutions. Showing results for "${query}".`}
                className="mt-4 lg:mt-12"
              />
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {results.map((service) => (
                  <ServiceItem key={service.slug} service={service} />
                ))}
              </div>
            </>
          )}
          <Link
            href="/bigriyo"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline mt-4 lg:mt-12">
            &lt;- Back to all services
          </Link>
        </>
      ) : (
        <>
          <Heading
            heading="Our Service Catalog"
            subHeading="Browse our curated collection of specialized repair and maintenance solutions. Try filtering the services above."
            className="mt-4 lg:mt-12"
          />
          <div className="space-y-16">
            {serviceCategories.map((category) => (
              <section key={category.slug} className="flex flex-col gap-6">
                <div className="group relative flex min-h-[280px] items-end overflow-hidden rounded-xl border border-border transition-all hover:shadow-lg md:min-h-[320px]">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    priority={false}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/40 to-black/30" />

                  <div className="relative z-10 w-full p-6 text-white md:p-8">
                    <h2 className="text-2xl font-bold transition-colors group-hover:text-primary-foreground md:text-4xl">
                      {category.name}
                    </h2>
                    <p className="mt-2 mb-6 max-w-2xl text-sm text-gray-200 line-clamp-2 md:line-clamp-none md:text-base">
                      {category.description}
                    </p>
                    <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-primary-foreground backdrop-blur-md">
                      {category.services.length} service{category.services.length === 1 ? "" : "s"} available
                    </span>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                    Available Services
                  </h3>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {category.services.map((service) => (
                      <ServiceItem key={service.slug} service={service} />
                    ))}
                  </div>
                </div>
              </section>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Services;
