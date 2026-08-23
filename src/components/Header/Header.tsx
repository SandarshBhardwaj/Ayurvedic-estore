import { Link } from "react-router-dom";
import Search from "../Search/Search";
import { useCart } from "../../context/CartContext";
import {
  Search as SearchIcon,
  UserRound,
  ShoppingBag,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";
import "./Header.css";

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalItems } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);


  return (
    <header className="site-header">
      <div className="announcement-bar">
        <p>Natural wellness, rooted in tradition.</p>
      </div>

      <div className="header-main">
        <div className="container header-container">

          {/* Mobile menu button */}
          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Logo */}
          <Link to="/" className="site-logo">
            <span className="logo-main">HAJMA</span>
            <span className="logo-subtitle">NATURAL WELLNESS</span>
          </Link>

          {/* Desktop navigation */}
          <nav className="desktop-navigation">
            <Link to="/">Home</Link>

            <div className="nav-dropdown">
              <button className="dropdown-button">
                Shop
                <ChevronDown size={15} />
              </button>

              <div className="dropdown-menu">
                 <Link to="/shop" className="dropdown-view-all">
                      View All Products
                    </Link>
                  <div className="dropdown-divider" />
                <Link to="/shop?category=diabetes">Diabetes Support</Link>
                <Link to="/shop?category=digestive">Digestive Health</Link>
                <Link to="/shop?category=joint-care">Joint Care</Link>
                <Link to="/shop?category=piles-relief">Piles Relief</Link>
              </div>
            </div>

            <Link to="/about">About Us</Link>
            <Link to="/research">Research</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          {/* Header actions */}
          <div className="header-actions">
            <button
             type="button"
             aria-label="Search"
            onClick={() => setSearchOpen(true)}
            >
             <SearchIcon size={21} />
            </button>

            <button aria-label="Account">
              <UserRound size={21} />
            </button>

           <Link
             to="/cart"
             className="cart-button"
            aria-label="Shopping cart"
            >
             <ShoppingBag size={21} />
             <span className="cart-count">{totalItems}</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile navigation */}
      <div className={`mobile-navigation ${mobileMenuOpen ? "open" : ""}`}>
        <Link to="/" onClick={() => setMobileMenuOpen(false)}>
          Home
        </Link>

        <Link to="/shop" onClick={() => setMobileMenuOpen(false)}>
          Shop
        </Link>

        <Link to="/about" onClick={() => setMobileMenuOpen(false)}>
          About Us
        </Link>

        <Link to="/research" onClick={() => setMobileMenuOpen(false)}>
          Research
        </Link>

        <Link to="/contact" onClick={() => setMobileMenuOpen(false)}>
          Contact
        </Link>
      </div>
      <Search
           open={searchOpen}
         onClose={() => setSearchOpen(false)}
       />
    </header>
  );
}

export default Header;