import type { Service } from "@/types";
import Image from "next/image";
import Link from "next/link";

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
          className="w-full px-6 py-2 rounded-lg border-2 border-secondary cursor-pointer transition-colors duration-250 bg-secondary text-secondary-foreground hover:bg-transparent hover:text-secondary dark:hover:text-secondary-foreground">
          Book Service
        </Link>
        <Link
          href={`/bigriyo/${service.slug}`}
          className="w-full px-6 py-2 rounded-lg border-2 border-secondary cursor-pointer transition-colors duration-250 text-secondary dark:text-secondary-foreground hover:text-secondary-foreground hover:bg-secondary">
          Browse More
        </Link>
      </div>
    </div>
  );
};

export default ServiceItem;
