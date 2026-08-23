export type ProductCategory =
  | "diabetes"
  | "digestive"
  | "joint-care"
  | "piles-relief";

export interface ProductDetail {
  tagline: string;
  longDescription: string;
  benefits: string[];
  ingredients: {
    name: string;
    description: string;
  }[];
  howToUse: string;
  details: {
    label: string;
    value: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
}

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
  featured?: boolean;
  details?: ProductDetail;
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
    featured: true,
    details: {
  tagline: "A thoughtfully formulated herbal wellness product.",
  
  longDescription:
    "DiaCurex is presented as a traditional wellness formulation made with carefully selected botanical ingredients. It is designed to fit simply into an everyday wellness routine.",

  benefits: [
    "Thoughtfully selected botanical ingredients",
    "Designed for convenient everyday use",
    "Inspired by traditional wellness practices",
  ],

  ingredients: [
    {
      name: "Botanical Blend",
      description:
        "A carefully selected combination of traditional botanical ingredients.",
    },
    {
      name: "Herbal Extracts",
      description:
        "Plant-based ingredients selected with attention to consistency and quality.",
    },
    {
      name: "Supporting Ingredients",
      description:
        "Additional ingredients used as part of the overall formulation.",
    },
  ],

  howToUse:
    "Use according to the instructions provided with the product packaging. Follow the recommended serving and storage instructions.",

  details: [
    {
      label: "Form",
      value: "Capsules",
    },
    {
      label: "Category",
      value: "Diabetes Support",
    },
    {
      label: "Packaging",
      value: "Bottle",
    },
    {
      label: "Storage",
      value: "Store in a cool, dry place.",
    },
  ],

  faqs: [
    {
      question: "How should this product be stored?",
      answer:
        "Keep the product in a cool, dry place and follow the storage instructions on the packaging.",
    },
    {
      question: "How do I use the product?",
      answer:
        "Follow the serving instructions supplied with the product.",
    },
    {
      question: "Is this product suitable for everyone?",
      answer:
        "Please review the product packaging and consult an appropriate healthcare professional when you have questions about whether a wellness product is suitable for you.",
    },
  ],
},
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
    featured: true,
    details: {
  tagline: "A thoughtfully formulated herbal wellness product.",
  
  longDescription:
    "DiaCurex is presented as a traditional wellness formulation made with carefully selected botanical ingredients. It is designed to fit simply into an everyday wellness routine.",

  benefits: [
    "Thoughtfully selected botanical ingredients",
    "Designed for convenient everyday use",
    "Inspired by traditional wellness practices",
  ],

  ingredients: [
    {
      name: "Botanical Blend",
      description:
        "A carefully selected combination of traditional botanical ingredients.",
    },
    {
      name: "Herbal Extracts",
      description:
        "Plant-based ingredients selected with attention to consistency and quality.",
    },
    {
      name: "Supporting Ingredients",
      description:
        "Additional ingredients used as part of the overall formulation.",
    },
  ],

  howToUse:
    "Use according to the instructions provided with the product packaging. Follow the recommended serving and storage instructions.",

  details: [
    {
      label: "Form",
      value: "Capsules",
    },
    {
      label: "Category",
      value: "Diabetes Support",
    },
    {
      label: "Packaging",
      value: "Bottle",
    },
    {
      label: "Storage",
      value: "Store in a cool, dry place.",
    },
  ],

  faqs: [
    {
      question: "How should this product be stored?",
      answer:
        "Keep the product in a cool, dry place and follow the storage instructions on the packaging.",
    },
    {
      question: "How do I use the product?",
      answer:
        "Follow the serving instructions supplied with the product.",
    },
    {
      question: "Is this product suitable for everyone?",
      answer:
        "Please review the product packaging and consult an appropriate healthcare professional when you have questions about whether a wellness product is suitable for you.",
    },
  ],
},
  },

  {
    id: "product-003",
    name: "Joint Care Formula",
    slug: "joint-care-formula",
    category: "joint-care",
    description: "Plant-based wellness support for active joints and mobility.",
    price: 1199,
    image: "/images/Products/joint-care.webp",
    details: {
  tagline: "A thoughtfully formulated herbal wellness product.",
  
  longDescription:
    "DiaCurex is presented as a traditional wellness formulation made with carefully selected botanical ingredients. It is designed to fit simply into an everyday wellness routine.",

  benefits: [
    "Thoughtfully selected botanical ingredients",
    "Designed for convenient everyday use",
    "Inspired by traditional wellness practices",
  ],

  ingredients: [
    {
      name: "Botanical Blend",
      description:
        "A carefully selected combination of traditional botanical ingredients.",
    },
    {
      name: "Herbal Extracts",
      description:
        "Plant-based ingredients selected with attention to consistency and quality.",
    },
    {
      name: "Supporting Ingredients",
      description:
        "Additional ingredients used as part of the overall formulation.",
    },
  ],

  howToUse:
    "Use according to the instructions provided with the product packaging. Follow the recommended serving and storage instructions.",

  details: [
    {
      label: "Form",
      value: "Capsules",
    },
    {
      label: "Category",
      value: "Diabetes Support",
    },
    {
      label: "Packaging",
      value: "Bottle",
    },
    {
      label: "Storage",
      value: "Store in a cool, dry place.",
    },
  ],

  faqs: [
    {
      question: "How should this product be stored?",
      answer:
        "Keep the product in a cool, dry place and follow the storage instructions on the packaging.",
    },
    {
      question: "How do I use the product?",
      answer:
        "Follow the serving instructions supplied with the product.",
    },
    {
      question: "Is this product suitable for everyone?",
      answer:
        "Please review the product packaging and consult an appropriate healthcare professional when you have questions about whether a wellness product is suitable for you.",
    },
  ],
},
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
    featured: true,
    details: {
  tagline: "A thoughtfully formulated herbal wellness product.",
  
  longDescription:
    "DiaCurex is presented as a traditional wellness formulation made with carefully selected botanical ingredients. It is designed to fit simply into an everyday wellness routine.",

  benefits: [
    "Thoughtfully selected botanical ingredients",
    "Designed for convenient everyday use",
    "Inspired by traditional wellness practices",
  ],

  ingredients: [
    {
      name: "Botanical Blend",
      description:
        "A carefully selected combination of traditional botanical ingredients.",
    },
    {
      name: "Herbal Extracts",
      description:
        "Plant-based ingredients selected with attention to consistency and quality.",
    },
    {
      name: "Supporting Ingredients",
      description:
        "Additional ingredients used as part of the overall formulation.",
    },
  ],

  howToUse:
    "Use according to the instructions provided with the product packaging. Follow the recommended serving and storage instructions.",

  details: [
    {
      label: "Form",
      value: "Capsules",
    },
    {
      label: "Category",
      value: "Diabetes Support",
    },
    {
      label: "Packaging",
      value: "Bottle",
    },
    {
      label: "Storage",
      value: "Store in a cool, dry place.",
    },
  ],

  faqs: [
    {
      question: "How should this product be stored?",
      answer:
        "Keep the product in a cool, dry place and follow the storage instructions on the packaging.",
    },
    {
      question: "How do I use the product?",
      answer:
        "Follow the serving instructions supplied with the product.",
    },
    {
      question: "Is this product suitable for everyone?",
      answer:
        "Please review the product packaging and consult an appropriate healthcare professional when you have questions about whether a wellness product is suitable for you.",
    },
  ],
},
  },

  {
    id: "product-005",
    name: "GlucoBalance",
    slug: "glucobalance",
    category: "diabetes",
    description:
      "A botanical wellness formulation designed for convenient everyday use.",
    price: 1099,
    originalPrice: 1299,
    image: "/images/Products/glucobalance.webp",
    badge: "New",
    featured: true,
    details: {
      tagline: "A thoughtfully formulated herbal wellness product.",
      longDescription:
        "GlucoBalance is a development-stage product concept built around a traditional botanical wellness approach.",
      benefits: [
        "Thoughtfully selected botanical ingredients",
        "Designed for convenient everyday use",
        "Inspired by traditional wellness practices",
      ],
      ingredients: [
        {
          name: "Botanical Blend",
          description:
            "A placeholder botanical blend for the development catalog.",
        },
        {
          name: "Herbal Extracts",
          description:
            "Placeholder plant-based ingredients selected for the formulation concept.",
        },
      ],
      howToUse:
        "Follow the usage instructions provided with the final product packaging.",
      details: [
        { label: "Form", value: "Capsules" },
        { label: "Category", value: "Diabetes Support" },
        { label: "Packaging", value: "Bottle" },
      ],
      faqs: [
        {
          question: "How should this product be stored?",
          answer:
            "Follow the storage instructions provided with the final packaging.",
        },
        {
          question: "How should I use it?",
          answer:
            "Follow the serving instructions supplied with the final product.",
        },
      ],
    },
  },

  {
    id: "product-006",
    name: "MetaboHerb",
    slug: "metaboherb",
    category: "diabetes",
    description:
      "A simple herbal wellness concept inspired by traditional botanical practices.",
    price: 1199,
    image: "/images/Products/metaboherb.webp",
  },

  {
    id: "product-007",
    name: "DigestEase",
    slug: "digestease",
    category: "digestive",
    featured: true,
    description:
      "A botanical wellness concept designed for an everyday digestive routine.",
    price: 949,
    originalPrice: 1099,
    image: "/images/Products/digestease.webp",
    badge: "New",
  },

  {
    id: "product-008",
    name: "GutBalance",
    slug: "gutbalance",
    category: "digestive",
    description:
      "A traditional-inspired herbal wellness formula for daily routines.",
    price: 1149,
    image: "/images/Products/gutbalance.webp",
  },

  {
    id: "product-009",
    name: "FlexiHerb",
    slug: "flexiherb",
    category: "joint-care",
    description:
      "A botanical wellness concept created around active everyday lifestyles.",
    price: 1249,
    originalPrice: 1399,
    image: "/images/Products/flexiherb.webp",
    badge: "New",
  },

  {
    id: "product-010",
    name: "JointEase",
    slug: "jointease",
    category: "joint-care",
    description:
      "A traditional-inspired wellness formulation for an active routine.",
    price: 999,
    image: "/images/Products/jointease.webp",
  },

  {
    id: "product-011",
    name: "PileComfort",
    slug: "pilecomfort",
    category: "piles-relief",
    description:
      "A botanical wellness concept focused on everyday digestive comfort.",
    price: 899,
    originalPrice: 999,
    image: "/images/Products/pilecomfort.webp",
    badge: "New",
  },

  {
    id: "product-012",
    name: "Digestive Comfort",
    slug: "digestive-comfort",
    category: "piles-relief",
    description:
      "A traditional-inspired wellness product concept for everyday routines.",
    price: 1049,
    image: "/images/Products/digestive-comfort.webp",
  },  

];
