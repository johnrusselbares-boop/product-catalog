import { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";
import SearchBar from "./components/SearchBar";
import { products } from "./data/products";
import "./App.css";

function App() {
  const [searchText, setSearchText] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  const [cartCount, setCartCount] = useState(0);
  const [lastAdded, setLastAdded] = useState("");

  // Update the search used for filtering after 300ms without typing.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchText);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchText]);

  const normalizedSearch = debouncedSearch.trim().toLowerCase();

  // Copy the products before filtering and sorting; the original array is unchanged.
  const filteredProducts = [...products]
    .filter((product) => product.title.toLowerCase().includes(normalizedSearch))
    .filter((product) => category === "All" || product.category === category);

  if (sortOrder === "low-to-high") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high-to-low") {
    filteredProducts.sort((a, b) => b.price - a.price);
  }

  // Update the browser tab title when the number of results changes.
  useEffect(() => {
    document.title = `CvSU Mini Store (${filteredProducts.length} results)`;
  }, [filteredProducts.length]);

  function handleAddToCart(productTitle) {
    setCartCount((currentCount) => currentCount + 1);
    setLastAdded(productTitle);
  }

  function handleClearFilters() {
    setSearchText("");
    setDebouncedSearch("");
    setCategory("All");
    setSortOrder("default");
  }

  return (
    <main className="app-shell">
      <header className="site-header">
        <p className="site-header__eyebrow">DCIT26 · Application Development</p>
        <h1>CvSU Mini Store</h1>
        <p className="site-header__description">
          Browse the catalog and add available products to your cart.
        </p>
      </header>

      <div className="cart-message" role="status" aria-live="polite">
        {cartCount === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <p>
            Items added to cart: <strong>{cartCount}</strong> (Last added:{" "}
            <strong>{lastAdded}</strong>)
          </p>
        )}
      </div>

      <section className="catalog" aria-labelledby="catalog-heading">
        <div className="catalog__heading">
          <h2 id="catalog-heading">Our Products</h2>
          <p>
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        <SearchBar
          searchText={searchText}
          onSearchChange={setSearchText}
          category={category}
          onCategoryChange={setCategory}
          sortOrder={sortOrder}
          onSortOrderChange={setSortOrder}
          onClearFilters={handleClearFilters}
        />

        {filteredProducts.length === 0 ? (
          <p className="empty-state" role="status">
            No products found. Try a different keyword or category.
          </p>
        ) : (
          <div className="product-grid">
            {filteredProducts.map((product) => {
              let badge = null;

              if (product.id === 1) {
                badge = (
                  <span className="product-badge product-badge--new">New</span>
                );
              } else if (product.id === 5) {
                badge = (
                  <span className="product-badge product-badge--sale">
                    Sale
                  </span>
                );
              }

              return (
                <ProductCard
                  key={product.id}
                  title={product.title}
                  price={product.price}
                  category={product.category}
                  inStock={product.inStock}
                  onAddToCart={handleAddToCart}
                >
                  {badge}
                </ProductCard>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}

export default App;
