import type { Product } from "../../data/products";
import ProductCard from "../ProductCard/ProductCard";
import "./ProductGrid.css";

interface ProductGridProps {
  products: Product[];
  title?: string;
  eyebrow?: string;
  showViewAll?: boolean;
}

function ProductGrid({
  products,
  title = "Best Sellers",
  eyebrow = "OUR COLLECTION",
  showViewAll = true,
}: ProductGridProps) {
  return (
    <section className="product-section section">
      <div className="container">
        <div className="product-section-header">
          <div>
            <span className="section-eyebrow">
              {eyebrow}
            </span>

            <h2 className="section-title">
              {title}
            </h2>
          </div>

          {showViewAll && (
            <a href="/shop" className="view-all-link">
              View All Products →
            </a>
          )}
        </div>

        <div className="product-grid">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ProductGrid;