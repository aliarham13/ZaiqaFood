export type CategorySlug = "shawarma" | "burger" | "pizza";

export interface Product {
  name: string;
  price: string;
  description: string;
  image: string;
  featured?: boolean;
}

export interface Category {
  slug: CategorySlug;
  name: string;
  description: string;
  image: string;
  products: Product[];
}
