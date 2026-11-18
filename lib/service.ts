import { serviceList } from "@/data";
import { getLevenshteinDistance } from "@/utils/fuze";

const services = serviceList.flatMap((category) =>
  category.services.map((service) => ({
    ...service,
    categorySlug: category.slug
  }))
);

export const filterServices = (query: string) => {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];

  return services.filter((service) =>
    service.keywords.some((keyword) =>
      words.some((word) => {
        const allowedErrors = word.length <= 5 ? 1 : 2;
        return keyword.startsWith(word) || getLevenshteinDistance(keyword, word) <= allowedErrors;
      })
    )
  );
};
