import type { Metadata } from "next";
import { CategoryMenuScreen } from "@/components/layout/MenuScreens";
import { categories, getCategory, locale } from "@/data/menu";
import { notFound } from "next/navigation";

export const instant = false;

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  return {
    title: category ? `${category.name} — ${locale.brand.name}` : locale.categoryErrors.notFoundTitle,
    description: category?.description ?? locale.categoryErrors.notFoundDescription,
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return <CategoryMenuScreen category={category} />;
}
