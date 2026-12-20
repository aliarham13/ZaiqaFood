import type { Category, CategorySlug } from "@/types/menu";

export const categories: Category[] = [
  {
    slug: "shawarma",
    name: "SHAWARMA",
    description: "Freshly prepared, packed with flavour.",
    image: "/images/shawarma/image_1.png",
    products: [
      { name: "Chicken Shawarma", price: "Rs. 350", description: "Char-grilled chicken, garlic sauce, and crisp pickles in warm pita.", image: "/images/shawarma/image_2.png" },
      { name: "Zinger Shawarma", price: "Rs. 450", description: "Crunchy fried zinger strips with fiery Zaiqa sauce and slaw.", image: "/images/shawarma/image_3.png" },
      { name: "Cheese Shawarma", price: "Rs. 500", description: "Double melted cheddar and mozzarella folded into spiced chicken.", image: "/images/shawarma/image_4.png" },
      { name: "Special Shawarma", price: "Rs. 550", description: "Chef's double-meat wrap with roasted garlic dip & fries.", image: "/images/shawarma/image_5.png", featured: true },
      { name: "Crispy Shawarma", price: "Rs. 400", description: "Golden-fried chicken tenders wrapped with smoky chipotle mayo.", image: "/images/shawarma/image_6.png" },
    ],
  },
  {
    slug: "burger",
    name: "BURGER",
    description: "Flame-grilled & stacked to perfection.",
    image: "/images/burger/image_1.png",
    products: [
      { name: "Zinger Burger", price: "Rs. 450", description: "Golden-fried crispy chicken thigh, crisp lettuce, and spicy mayo.", image: "/images/burger/image_2.png" },
      { name: "Chicken Burger", price: "Rs. 350", description: "Char-grilled chicken fillet with herb mayo and caramelized onions.", image: "/images/burger/image_3.png" },
      { name: "Beef Burger", price: "Rs. 550", description: "Juicy flame-grilled beef patty with smoky glaze in brioche bun.", image: "/images/burger/image_4.png" },
      { name: "Cheese Burger", price: "Rs. 500", description: "Double melted aged cheddar over a seared patty and house sauce.", image: "/images/burger/image_5.png" },
      { name: "Special Zaiqa Burger", price: "Rs. 650", description: "Double stacked patty, crispy onion rings, cheddar, and Zaiqa sauce.", image: "/images/burger/image_6.png", featured: true },
    ],
  },
  {
    slug: "pizza",
    name: "PIZZA",
    description: "Stone-baked crust with golden melted cheese.",
    image: "/images/pizza/image_1.png",
    products: [
      { name: "Chicken Tikka Pizza", price: "Rs. 900", description: "Smoky tikka chicken, red onions, and bubbly mozzarella.", image: "/images/pizza/image_1.png" },
      { name: "Fajita Pizza", price: "Rs. 950", description: "Zesty fajita chicken strips, bell peppers, and golden cheese.", image: "/images/pizza/image_1.png" },
      { name: "Malai Boti Pizza", price: "Rs. 1,000", description: "Creamy malai chicken chunks over rich white garlic base.", image: "/images/pizza/image_1.png" },
      { name: "Cheese Lover Pizza", price: "Rs. 1,100", description: "Four-cheese blend baked to golden, bubbling perfection.", image: "/images/pizza/image_1.png" },
      { name: "Special Zaiqa Pizza", price: "Rs. 1,200", description: "Supreme house specialty with spiced meats, olives, and extra cheese.", image: "/images/pizza/image_1.png", featured: true },
    ],
  },
];

export function getCategory(slug: CategorySlug) {
  return categories.find((category) => category.slug === slug);
}
