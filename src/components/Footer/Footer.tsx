import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            HAJMA
          </Link>

          <p>
            Thoughtful wellness inspired by nature,
            tradition, and everyday care.
          </p>
        </div>

        <div className="footer-column">
          <h3>Shop</h3>

          <Link to="/shop">All Products</Link>
          <Link to="/shop?category=diabetes">
            Diabetes Support
          </Link>
          <Link to="/shop?category=digestive">
            Digestive Health
          </Link>
          <Link to="/shop?category=joint-care">
            Joint Care
          </Link>
        </div>

        <div className="footer-column">
          <h3>Company</h3>

          <Link to="/about">About Us</Link>
          <Link to="/research">Research</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="footer-column">
          <h3>Contact</h3>

          <span>hello@example.com</span>
          <span>+91 00000 00000</span>
          <span>India</span>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <span>
            © 2026 Hajma. All rights reserved.
          </span>

          <span>
            Built with care.
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;