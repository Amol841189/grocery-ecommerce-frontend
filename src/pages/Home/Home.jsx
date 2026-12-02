import { useState } from "react";
import { ShoppingCart, LoaderCircle } from "lucide-react";

import useProducts from "./hooks/useProducts";
import useCart from "./hooks/useCart";

import Header from "../../components/Header/Header";

import PromoBanner from "./components/PromoBanner";
import CategorySection from "./components/CategorySection";
import ProductSection from "./components/ProductSection";

import CartDrawer from "../../pages/cart/CartDrawer";
import ViewCartButton from "../../pages/cart/ViewCartButton";

import "./Home.css";

export default function Home() {
  const [cartOpen, setCartOpen] = useState(false);

  // Products
  const { products, loading } = useProducts();

  // Cart
  const { cartItems, cartItemCount, cartRefresh, handleCartUpdated } = useCart();

  if (loading) {
    return (
      <div className="home-loading-page">
        <div className="home-loading-glass">
          <div className="home-loading-icon">
            <LoaderCircle
              size={24}
              strokeWidth={1.8}
              className="loading-spinner"
            />
          </div>

          <div>
            <strong>Loading FreshBasket</strong>
            <span>Preparing fresh products for you...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="home-layout">
      <Header />

      <main className="home-page">
        <section className="home-glass-section">
          <PromoBanner />
        </section>

        <section className="home-glass-section">
          <CategorySection />
        </section>

        <section className="home-glass-section">
          <ProductSection
            title="Today's Deals"
            products={products.filter((product) => product.inStock)}
            cartItems={cartItems}
            onCartUpdated={handleCartUpdated}
            cartRefresh={cartRefresh}
            limit={8}
          />
        </section>

        <section className="home-glass-section">
          <ProductSection
            title="All Products"
            products={products}
            cartItems={cartItems}
            onCartUpdated={handleCartUpdated}
            cartRefresh={cartRefresh}
          />
        </section>
      </main>

      {cartItemCount > 0 && (
        <div className="home-cart-wrapper">
          <div className="home-cart-glass">
            <ShoppingCart size={18} strokeWidth={1.9} />

            <ViewCartButton
              itemCount={cartItemCount}
              onClick={() => setCartOpen(true)}
            />
          </div>
        </div>
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCartUpdated={handleCartUpdated}
      />
    </div>
  );
}
