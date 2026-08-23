import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import "./Cart.css";

function Cart() {
  const {
    items,
    removeFromCart,
    updateQuantity,
    subtotal,
    clearCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <main className="cart-page section">
        <div className="container empty-cart">
          <span className="section-eyebrow">
            YOUR CART
          </span>

          <h1 className="section-title">
            Your cart is empty
          </h1>

          <p>
            Discover something that fits your wellness journey.
          </p>

          <Link to="/shop" className="cart-continue-button">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="cart-page section">
      <div className="container">
        <div className="cart-header">
          <div>
            <span className="section-eyebrow">
              YOUR CART
            </span>

            <h1 className="section-title">
              Shopping Cart
            </h1>
          </div>

          <button
            type="button"
            className="clear-cart-button"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        </div>

        <div className="cart-layout">
          <div className="cart-items">
            {items.map((item) => (
              <article
                key={item.product.id}
                className="cart-item"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="cart-item-image"
                />

                <div className="cart-item-details">
                  <span className="product-category">
                    {item.product.category.replace("-", " ")}
                  </span>

                  <h2>{item.product.name}</h2>

                  <span className="cart-item-price">
                    ₹{item.product.price.toLocaleString("en-IN")}
                  </span>

                  <div className="cart-item-actions">
                    <div className="quantity-selector">
                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity - 1,
                          )
                        }
                      >
                        −
                      </button>

                      <span>{item.quantity}</span>

                      <button
                        type="button"
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            item.quantity + 1,
                          )
                        }
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      className="remove-item-button"
                      onClick={() =>
                        removeFromCart(item.product.id)
                      }
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <aside className="cart-summary">
            <h2>Order Summary</h2>

            <div className="cart-summary-row">
              <span>Subtotal</span>

              <strong>
                ₹{subtotal.toLocaleString("en-IN")}
              </strong>
            </div>

            <div className="cart-summary-row">
              <span>Shipping</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="cart-summary-divider" />

            <div className="cart-summary-total">
              <span>Total</span>

              <strong>
                ₹{subtotal.toLocaleString("en-IN")}
              </strong>
            </div>

            <button
              type="button"
              className="checkout-button"
            >
              Proceed to Checkout
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default Cart;