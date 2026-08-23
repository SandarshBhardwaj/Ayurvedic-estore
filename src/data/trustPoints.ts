export interface TrustPoint {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export const trustPoints: TrustPoint[] = [
  {
    id: "trust-001",
    title: "Natural Ingredients",
    description:
      "Thoughtfully selected ingredients inspired by traditional wellness.",
    icon: "leaf",
  },
  {
    id: "trust-002",
    title: "Carefully Formulated",
    description:
      "Formulations created with attention to quality and consistency.",
    icon: "flask",
  },
  {
    id: "trust-003",
    title: "Quality Assured",
    description:
      "A commitment to careful sourcing, production, and quality standards.",
    icon: "shield",
  },
  {
    id: "trust-004",
    title: "Made With Care",
    description:
      "Every product is prepared with the intention of supporting everyday wellness.",
    icon: "heart",
  },
];