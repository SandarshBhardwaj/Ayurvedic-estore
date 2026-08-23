import Hero from "../../components/Hero/Hero";
import ProductGrid from "../../components/ProductGrid/ProductGrid";
import StorySection from "../../components/StorySection/StorySection";
import HealthGoals from "../../components/HealthGoals/HealthGoals";
import TrustSection from "../../components/TrustSection/TrustSection";
import { products } from "../../data/products";
import Testimonials from "../../components/Testimonials/Testimonials";

function Home() {
  return (
    <>
      <Hero />

      <ProductGrid products={products} />

      <StorySection />

      <HealthGoals />

      <TrustSection />
      
      <Testimonials />
    </>
  );
}

export default Home;