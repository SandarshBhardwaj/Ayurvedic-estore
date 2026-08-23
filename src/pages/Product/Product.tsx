import { Link, useParams } from "react-router-dom";
import { products } from "../../data/products";
import "./Product.css";
import { useCart } from "../../context/CartContext";
import { useState } from "react";
import RelatedProducts from "../../components/RelatedProducts/RelatedProducts";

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
        {product.details && (
  <>
    <section className="product-benefits section">
      <div className="container">
        <div className="product-section-heading">
          <span className="section-eyebrow">
            WHY IT'S THOUGHTFULLY MADE
          </span>

          <h2 className="section-title">
            Designed for everyday wellness.
          </h2>
        </div>

        <div className="product-benefits-grid">
          {product.details.benefits.map((benefit) => (
            <article
              key={benefit}
              className="product-benefit-card"
            >
              <span>✓</span>
              <p>{benefit}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="product-overview section">
      <div className="container product-overview-grid">
        <div>
          <span className="section-eyebrow">
            PRODUCT OVERVIEW
          </span>

          <h2 className="section-title">
            More about {product.name}.
          </h2>
        </div>

        <div className="product-overview-copy">
          <p>
            {product.details.longDescription}
          </p>
        </div>
      </div>
    </section>

    <section className="product-ingredients section">
      <div className="container">
        <div className="product-section-heading">
          <span className="section-eyebrow">
            FORMULATION
          </span>

          <h2 className="section-title">
            What's inside.
          </h2>
        </div>

        <div className="ingredient-grid">
          {product.details.ingredients.map((ingredient) => (
            <article
              key={ingredient.name}
              className="ingredient-card"
            >
              <h3>{ingredient.name}</h3>

              <p>{ingredient.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>

    <section className="product-usage section">
      <div className="container product-usage-grid">
        <div className="product-usage-card">
          <span className="section-eyebrow">
            HOW TO USE
          </span>

          <h2 className="section-title">
            Simple to incorporate.
          </h2>

          <p>
            {product.details.howToUse}
          </p>
        </div>

        <div className="product-details-card">
          <span className="section-eyebrow">
            PRODUCT DETAILS
          </span>

          <div className="product-details-list">
            {product.details.details.map((detail) => (
              <div
                key={detail.label}
                className="product-detail-row"
              >
                <strong>{detail.label}</strong>
                <span>{detail.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>

    <section className="product-faq section">
      <div className="container">
        <div className="product-section-heading">
          <span className="section-eyebrow">
            QUESTIONS
          </span>

          <h2 className="section-title">
            Frequently asked.
          </h2>
        </div>

        <div className="product-faq-list">
          {product.details.faqs.map((faq) => (
            <details
              key={faq.question}
              className="product-faq-item"
            >
              <summary>{faq.question}</summary>

              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  </>
)}
      </div>
      <RelatedProducts
  currentProduct={product}
  products={products}
/>
      
    </main>
  );
}

export default Product;