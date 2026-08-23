import { Search as SearchIcon, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../../data/products";
import "./Search.css";

interface SearchProps {
  open: boolean;
  onClose: () => void;
}

function Search({ open, onClose }: SearchProps) {
  const [query, setQuery] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(query.toLowerCase()),
  );

  if (!open) {
    return null;
  }

  return (
    <div className="search-overlay">
      <div className="search-panel">
        <div className="container search-container">
          <div className="search-header">
            <div className="search-input-wrapper">
              <SearchIcon size={21} />

              <input
                type="text"
                placeholder="Search products..."
                value={query}
                onChange={(event) =>
                  setQuery(event.target.value)
                }
                autoFocus
              />
            </div>

            <button
              type="button"
              className="search-close-button"
              onClick={onClose}
              aria-label="Close search"
            >
              <X size={24} />
            </button>
          </div>

          {query.trim() !== "" && (
            <div className="search-results">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.slug}`}
                    className="search-result"
                    onClick={onClose}
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                    />

                    <div>
                      <span>{product.category.replace("-", " ")}</span>
                      <h3>{product.name}</h3>
                    </div>
                  </Link>
                ))
              ) : (
                <p className="search-no-results">
                  No products found.
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Search;