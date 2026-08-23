import { ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";
import type { Product } from "../../data/products";
import "./ProductCard.css";
import { Link } from "react-router-dom";

interface ProductCardProps {
  product: Product;
}

function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const discount = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) /
          product.originalPrice) *
          100,
      )
    : null;

  return (
    <article className="product-card">
  <div className="product-image-wrapper">
    {product.badge && (
      <span className="product-badge">{product.badge}</span>
    )}

    {discount && (
      <span className="product-discount">
        {discount}% OFF
      </span>
    )}

    <Link
      to={`/product/${product.slug}`}
      className="product-image-link"
    >
      <img
        src={product.image}
        alt={product.name}
        className="product-image"
      />
    </Link>

    <button
      type="button"
      className="product-cart-button"
      onClick={() => addToCart(product)}
      aria-label={`Add ${product.name} to cart`}
    >
      <ShoppingBag size={19} strokeWidth={2} />
    </button>
  </div>

  <Link
    to={`/product/${product.slug}`}
    className="product-card-link"
  >

      <div className="product-information">
        <span className="product-category">
          {product.category.replace("-", " ")}
        </span>

        <h3 className="product-name">
          {product.name}
        </h3>

        <p className="product-description">
          {product.description}
        </p>

        <div className="product-pricing">
          <span className="product-price">
            ₹{product.price.toLocaleString("en-IN")}
          </span>

          {product.originalPrice && (
            <span className="product-original-price">
              ₹{product.originalPrice.toLocaleString("en-IN")}
            </span>
          )}
        </div>
      </div>
      </Link>
    </article>
  );
}

export default ProductCard;