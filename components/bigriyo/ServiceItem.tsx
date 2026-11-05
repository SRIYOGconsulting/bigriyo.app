import type { Service } from "@/types";
import Image from "next/image";
import Link from "next/link";

interface ServiceItemProps {
  service: Service;
}

const ServiceItem = ({ service }: ServiceItemProps) => {
  return (
    <div className="group flex flex-col p-4 justify-between rounded-xl border border-border bg-card transition-all hover:shadow-md">
      <div className="relative h-80 w-full overflow-hidden rounded-lg">
        <Image
          src={service.image}
          alt={service.name}
          fill
          loading="lazy"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="my-4">
        <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">{service.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{service.shortDesc}</p>
      </div>
      <div className="flex items-center justify-between text-center gap-4">
        <Link
          href={`/book?repair=${service.slug}`}
          className="w-full border-2 border-secondary bg-secondary text-sm text-secondary-foreground font-medium px-6 py-2.5 rounded-lg hover:bg-transparent hover:text-secondary transition-all duration-300 cursor-pointer">
          Book Service
        </Link>
        <Link
          href={`/bigriyo/${service.slug}`}
          className="w-full border-2 font-medium text-secondary border-secondary px-6 py-2.5 text-sm rounded-lg hover:text-secondary-foreground hover:bg-secondary transition-all duration-300 cursor-pointer">
          Browse More
        </Link>
      </div>
    </div>
  );
};

export default ServiceItem;
