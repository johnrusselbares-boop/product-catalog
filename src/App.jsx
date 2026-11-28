import { useState } from "react";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";
import "./App.css";

function App() {
  const [cartCount, setCartCount] = useState(0);
  const [lastAdded, setLastAdded] = useState("");

  function handleAddToCart(productTitle) {
    setCartCount((currentCount) => currentCount + 1);
    setLastAdded(productTitle);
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
          <p>{products.length} items in the catalog</p>
        </div>

        <div className="product-grid">
          {products.map((product) => {
            let badge = null;

            if (product.id === 1) {
              badge = (
                <span className="product-badge product-badge--new">New</span>
              );
            } else if (product.id === 5) {
              badge = (
                <span className="product-badge product-badge--sale">Sale</span>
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
      </section>
    </main>
  );
}

export default App;
