export interface Testimonial {
  id: string;
  name: string;
  text: string;
  location: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "testimonial-001",
    name: "Ananya Sharma",
    text: "The experience has been wonderful. The products feel thoughtfully made and fit naturally into my routine.",
    location: "Delhi",
    rating: 5,
  },
  {
    id: "testimonial-002",
    name: "Rahul Mehta",
    text: "I really appreciate the focus on natural ingredients and the overall quality of the products.",
    location: "Jaipur",
    rating: 5,
  },
  {
    id: "testimonial-003",
    name: "Priya Verma",
    text: "The ordering process was simple, the packaging was lovely, and the products have become part of my daily wellness routine.",
    location: "Dehradun",
    rating: 5,
  },
];