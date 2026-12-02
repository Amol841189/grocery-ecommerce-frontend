import "./MobileBottomBar.css";
import { useLocation, useNavigate } from "react-router-dom";

export default function MobileBottomBar({
  activeTab = "home",
  onHome,
  onCategories,
  onCart,
  onAccount,
  cartCount = 0,
}) {
  const location = useLocation();
  const navigate = useNavigate();

  const currentTab =
    activeTab !== "home"
      ? activeTab
      : location.pathname === "/account"
        ? "account"
        : location.pathname.startsWith("/category") ||
            location.pathname === "/products"
          ? "categories"
          : location.pathname === "/"
            ? "home"
            : "";

  const goHome = onHome || (() => navigate("/"));
  const goCategories = onCategories || (() => navigate("/products"));
  const goCart = onCart || (() => navigate("/checkout"));
  const goAccount = onAccount || (() => navigate("/account"));

  return (
    <nav className="mobile-bottom-bar">

      {/* HOME */}
      <button
        type="button"
        className={
            currentTab === "home"
            ? "mobile-bottom-item active"
            : "mobile-bottom-item"
        }
        onClick={goHome}
      >
        <span className="mobile-bottom-icon">⌂</span>
        <span className="mobile-bottom-label">
          Home
        </span>
      </button>

      {/* CATEGORIES */}
      <button
        type="button"
        className={
            currentTab === "categories"
            ? "mobile-bottom-item active"
            : "mobile-bottom-item"
        }
        onClick={goCategories}
      >
        <span className="mobile-bottom-icon">☷</span>
        <span className="mobile-bottom-label">
          Categories
        </span>
      </button>

      {/* CART */}
      <button
        type="button"
        className={
            currentTab === "cart"
            ? "mobile-bottom-item active cart-item"
            : "mobile-bottom-item cart-item"
        }
        onClick={goCart}
      >
        <span className="mobile-bottom-icon">
          🛒

          {cartCount > 0 && (
            <span className="mobile-cart-count">
              {cartCount}
            </span>
          )}
        </span>

        <span className="mobile-bottom-label">
          Cart
        </span>
      </button>

      {/* ACCOUNT */}
      <button
        type="button"
        className={
            currentTab === "account"
            ? "mobile-bottom-item active"
            : "mobile-bottom-item"
        }
        onClick={goAccount}
      >
        <span className="mobile-bottom-icon">
          👤
        </span>

        <span className="mobile-bottom-label">
          Account
        </span>
      </button>

    </nav>
  );
}