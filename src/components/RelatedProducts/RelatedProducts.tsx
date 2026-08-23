import type { Product } from "../../data/products";
import ProductGrid from "../ProductGrid/ProductGrid";
import "./RelatedProducts.css";

interface RelatedProductsProps {
  currentProduct: Product;
  products: Product[];
}

function RelatedProducts({
  currentProduct,
  products,
}: RelatedProductsProps) {
  const relatedProducts = products
    .filter(
      (product) =>
        product.category === currentProduct.category &&
        product.id !== currentProduct.id,
    )
    .slice(0, 3);

  if (relatedProducts.length === 0) {
    return null;
  }

  return (
    <section className="related-products">
      <ProductGrid
        products={relatedProducts}
        title="You May Also Like"
        eyebrow="EXPLORE MORE"
        showViewAll
      />
    </section>
  );
}

export default RelatedProducts;