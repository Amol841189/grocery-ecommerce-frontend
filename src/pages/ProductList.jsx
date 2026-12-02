import { useEffect, useState } from "react";

import Header from "../components/Header/Header";
import ProductCard from "../components/Product/ProductCard";
import Sidebar from "../components/Sidebar/Sidebar";

import CartDrawer from "../pages/cart/CartDrawer";
import ViewCartButton from "../pages/cart/ViewCartButton";

import { getCart } from "../services/cartService";
import api from "../services/api";

import "./ProductList.css";

export default function ProductList() {
  // =====================================================
  // PRODUCTS
  // =====================================================

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // =====================================================
  // CART
  // =====================================================

  const [cartOpen, setCartOpen] = useState(false);

  const [cartItems, setCartItems] = useState([]);

  const [cartItemCount, setCartItemCount] = useState(0);

  // =====================================================
  // SIDEBAR FILTERS
  // =====================================================

  const [selectedCategory, setSelectedCategory] = useState("All Products");

  const [selectedBrand, setSelectedBrand] = useState("");

  const [inStockOnly, setInStockOnly] = useState(false);

  // Pagination States
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const pageSize = 12;

  useEffect(() => {
    loadProducts();
  }, [currentPage, selectedCategory, selectedBrand, inStockOnly]);

  useEffect(() => {
    loadCartCount();
  }, []);

  async function loadProducts() {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/products/page", {
        params: {
          page: currentPage,
          size: pageSize,
          category:
            selectedCategory === "All Products" ? undefined : selectedCategory,
          brand: selectedBrand || undefined,
          inStockOnly: inStockOnly,
        },
      });

      const data = response.data;

      setProducts(data.content || []);
      setTotalPages(data.totalPages || 0);
      setTotalElements(data.totalElements || 0);
    } catch (error) {
      console.error("Product loading error:", error);
      setError("Unable to load products");
    } finally {
      setLoading(false);
    }
  }

  // =====================================================
  // LOAD CART COUNT
  // =====================================================

  async function loadCartCount() {
    try {
      const cart = await getCart();

      console.log("========== CART DEBUG ==========");
      console.log("Full cart response:", cart);
      console.log("Cart items:", cart?.items);
      console.log("Cart item count:", cart?.items?.length);
      console.log("================================");

      const items = cart?.items || [];

      // Save cart items so ProductCards can use them
      setCartItems(items);

      const count = items.reduce(
        (total, item) => total + Number(item.quantity || 0),
        0,
      );

      console.log("Calculated quantity count:", count);
      setCartItemCount(count);
    } catch (error) {
      console.error("Cart count error:", error);

      setCartItems([]);
      setCartItemCount(0);
    }
  }
  // =====================================================
  // CART UPDATED
  // =====================================================

  async function handleCartUpdated() {
    try {
      await loadCartCount();
    } catch (error) {
      console.error("Failed to update cart:", error);
    }
  }


  // Filter Handler For Paginaiton Reset
  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    setCurrentPage(0);
  };

  const handleBrandChange = (value) => {
    setSelectedBrand(value);
    setCurrentPage(0);
  };

  const handleStockChange = (value) => {
    setInStockOnly(value);
    setCurrentPage(0);
  };
  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return <div className="loading">Loading products...</div>;
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return <div className="error">{error}</div>;
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="store">
      {/* =================================================
                HEADER
            ================================================= */}

      <Header />

      {/* =================================================
                MAIN
            ================================================= */}

      <main className="main">
        <div className="shop-layout">
          {/* =================================================
                        SIDEBAR
                    ================================================= */}
              <Sidebar
                  selectedCategory={selectedCategory}
                  setSelectedCategory={handleCategoryChange}
                  selectedBrand={selectedBrand}
                  setSelectedBrand={handleBrandChange}
                  inStockOnly={inStockOnly}
                  setInStockOnly={handleStockChange}
              />
          {/* =================================================
                        PRODUCTS
                    ================================================= */}

          <section className="products-section">
            {/* =================================================
                            TITLE
                        ================================================= */}

            <div className="page-title">
              <div>
                <h1>Fresh groceries delivered fast</h1>

                <p>Quality products at great prices</p>
              </div>

        <span>{totalElements} products</span>
            </div>

            {/* =================================================
                            PRODUCT GRID
                        ================================================= */}

            <div className="product-grid">
    {products.length > 0 ? (
        products.map((product) => (
            <ProductCard
                key={product.productId}
                product={product}
                cartItems={cartItems}
                onCartUpdated={handleCartUpdated}
            />
        ))
    ) : (
        <div className="no-products">
            <div className="no-products-icon">🛒</div>
            <h3>No products found</h3>
            <p>Try changing your filters.</p>
        </div>
    )}
            </div>
            {totalPages > 0 && (
    <div className="pagination-container">
        <p>
            Showing {currentPage * pageSize + 1}–
            {Math.min((currentPage + 1) * pageSize, totalElements)}
            {" "}of {totalElements} products
        </p>

        <div className="pagination-buttons">
            <button
                disabled={currentPage === 0 || loading}
                onClick={() => setCurrentPage((prev) => prev - 1)}
            >
                Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => (
                <button
                    key={index}
                    className={
                        currentPage === index ? "active-page" : ""
                    }
                    disabled={loading}
                    onClick={() => setCurrentPage(index)}
                >
                    {index + 1}
                </button>
            ))}

            <button
                disabled={currentPage >= totalPages - 1 || loading}
                onClick={() => setCurrentPage((prev) => prev + 1)}
            >
                Next
            </button>
        </div>
    </div>
)}
          </section>
        </div>
      </main>

      {/* =================================================
                VIEW CART BUTTON
            ================================================= */}

      <ViewCartButton
        itemCount={cartItemCount}
        onClick={() => {
          // ONLY HERE CART OPENS

          setCartOpen(true);
        }}
      />

      {/* =================================================
                CART DRAWER
            ================================================= */}
      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        onCartUpdated={handleCartUpdated}
      />
    </div>
  );
}
