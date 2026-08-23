import { Link, useParams } from "react-router-dom";
import { products } from "../../data/products";
import "./Product.css";
import { useCart } from "../../context/CartContext";
import { useState } from "react";

function Product() {
  const { slug } = useParams<{ slug: string }>();
  const [quantity, setQuantity] = useState(1);

  const product = products.find(
    (item) => item.slug === slug,
  );
  const { addToCart } = useCart();
  if (!product) {
    return (
      <main className="section">
        <div className="container product-not-found">
          <h1>Product Not Found</h1>

          <p>
            We couldn't find the product you're looking for.
          </p>

          <Link to="/shop">
            Back to Shop →
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="product-page section">
      <div className="container">
        <Link
          to="/shop"
          className="product-back-link"
        >
          ← Back to Shop
        </Link>

        <div className="product-detail">
          <div className="product-detail-image-wrapper">
            <img
              src={product.image}
              alt={product.name}
              className="product-detail-image"
            />
          </div>

          <div className="product-detail-content">
            <span className="product-detail-category">
              {product.category.replace("-", " ")}
            </span>

            <h1 className="product-detail-title">
              {product.name}
            </h1>

            <div className="product-detail-price">
              <span>
                ₹{product.price.toLocaleString("en-IN")}
              </span>

              {product.originalPrice && (
                <span className="product-detail-original-price">
                  ₹
                  {product.originalPrice.toLocaleString("en-IN")}
                </span>
              )}
            </div>

            <p className="product-detail-description">
              {product.description}
            </p>

            <div className="product-detail-divider" />

            <div className="product-detail-actions">
              <div className="quantity-selector">
  <button
    type="button"
    onClick={() =>
      setQuantity((current) => Math.max(1, current - 1))
    }
  >
    −
  </button>

  <span>{quantity}</span>

  <button
    type="button"
    onClick={() =>
      setQuantity((current) => current + 1)
    }
  >
    +
  </button>
</div>

              <button
  type="button"
  className="add-to-cart-button"
  onClick={() => {
    for (let i = 0; i < quantity; i += 1) {
      addToCart(product);
    }
  }}
>
  Add to Cart
</button>
            </div>

            <div className="product-detail-info">
              <div>
                <strong>Quality</strong>
                <span>Carefully selected ingredients</span>
              </div>

              <div>
                <strong>Shipping</strong>
                <span>Delivery available across India</span>
              </div>

              <div>
                <strong>Support</strong>
                <span>We're here to help</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Product;