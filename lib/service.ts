import { serviceCategories } from "@/data";
import { getLevenshteinDistance } from "@/utils/fuze";

const services = serviceCategories.flatMap((category) =>
  category.services.map((service) => ({
    ...service,
    categorySlug: category.slug
  }))
);

export const randomServices = (count: number) => {
  const shuffled = [...services];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled.slice(0, count);
};

export const filterServices = (query: string) => {
  const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  if (!words.length) return [];

  return services.filter((service) =>
    service.keywords.some((keyword) => {
      const lowerKeyword = keyword.toLowerCase();
      return words.some((word) => {
        const allowedErrors = word.length <= 5 ? 1 : 2;
        return lowerKeyword.startsWith(word) || getLevenshteinDistance(lowerKeyword, word) <= allowedErrors;
      });
    })
  );
};
