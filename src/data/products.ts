export type ProductCategory =
  | "diabetes"
  | "digestive"
  | "joint-care"
  | "piles-relief";

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "product-001",
    name: "DiaCurex",
    slug: "diacurex",
    category: "diabetes",
    description: "A traditional wellness formulation for everyday metabolic support.",
    price: 1299,
    originalPrice: 1499,
    image: "/images/Products/diacurex.webp",
    badge: "Bestseller",
  },

  {
    id: "product-002",
    name: "Paachan Pro",
    slug: "paachan-pro",
    category: "digestive",
    description: "A herbal formulation designed to support comfortable digestion.",
    price: 999,
    originalPrice: 1199,
    image: "/images/Products/paachan-pro.webp",
  },

  {
    id: "product-003",
    name: "Joint Care Formula",
    slug: "joint-care-formula",
    category: "joint-care",
    description: "Plant-based wellness support for active joints and mobility.",
    price: 1199,
    image: "/images/Products/joint-care.webp",
  },

  {
    id: "product-004",
    name: "Piles Relief Formula",
    slug: "piles-relief-formula",
    category: "piles-relief",
    description: "A traditional herbal wellness formulation for digestive comfort.",
    price: 899,
    originalPrice: 999,
    image: "/images/Products/piles-relief.webp",
  },
];