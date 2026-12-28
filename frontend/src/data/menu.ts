import english from "@/locales/en.json";
import type { Category, CategorySlug, Locale } from "@/types/menu";

const categorySlugs = new Set<string>(["shawarma", "burger", "fries", "pizza"]);

function isCategorySlug(slug: string): slug is CategorySlug {
  return categorySlugs.has(slug);
}

const categories: Category[] = english.categories.map((category) => {
  if (!isCategorySlug(category.slug)) {
    throw new Error(`Unknown menu category slug: ${category.slug}`);
  }
  return { ...category, slug: category.slug };
});

export const locale: Locale = { ...english, categories };
export { categories };

export function getCategory(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
