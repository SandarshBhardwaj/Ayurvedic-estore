export interface HealthGoal {
  id: string;
  name: string;
  slug: string;
  description: string;
  image: string;
}

export const healthGoals: HealthGoal[] = [
  {
    id: "goal-001",
    name: "Diabetes Support",
    slug: "diabetes",
    description: "Natural wellness support for metabolic health.",
    image: "/images/Categories/diabetes.webp",
  },

  {
    id: "goal-002",
    name: "Digestive Health",
    slug: "digestive",
    description: "Support for comfortable and balanced digestion.",
    image: "/images/Categories/digestive.webp",
  },

  {
    id: "goal-003",
    name: "Joint Care",
    slug: "joint-care",
    description: "Wellness support for active joints and mobility.",
    image: "/images/Categories/joint-care.webp",
  },

  {
    id: "goal-004",
    name: "Piles Relief",
    slug: "piles-relief",
    description: "Traditional wellness support for digestive comfort.",
    image: "/images/Categories/piles-relief.webp",
  },
];