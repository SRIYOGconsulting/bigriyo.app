import { serviceList } from "@/data";

const services = serviceList.flatMap((category) =>
  category.services.map((service) => ({
    ...service,
    categorySlug: category.slug
  }))
);

export const filterServices = (query: string) =>
  services.filter((service) =>
    query
      .toLowerCase()
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .some((word) => service.keywords.some((keyword) => keyword.toLowerCase().includes(word)))
  );
