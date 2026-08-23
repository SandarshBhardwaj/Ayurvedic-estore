import { useSearchParams } from "react-router-dom";

import { products } from "../../data/products";
import { healthGoals } from "../../data/categories";
import ProductGrid from "../../components/ProductGrid/ProductGrid";

function Shop() {
  const [searchParams] = useSearchParams();

  const category = searchParams.get("category");

  const filteredProducts = category
    ? products.filter((product) => product.category === category)
    : products;

  return (
    <main>
      <section className="section shop-header">
        <div className="container">
          <span className="section-eyebrow">
            OUR COLLECTION
          </span>

          <h1 className="section-title">
            {category
            ? healthGoals.find((goal) => goal.slug === category)?.name ??
             "All Products"
            : "All Products"}
          </h1>

          <p>
            Explore our collection of thoughtfully crafted
            wellness products.
          </p>
        </div>
      </section>

      <ProductGrid
        products={filteredProducts}
        title="All Products"
        showViewAll={false}
        />
    </main>
  );
}

export default Shop;