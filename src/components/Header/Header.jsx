import { useNavigate } from "react-router-dom";

import {
  MapPin,
  ChevronDown,
  Search,
  UserRound,
  Package,
  ShoppingCart,
} from "lucide-react";

import HeaderLocation from "../location/HeaderLocation";
import "./Header.css";
import appLogo from "../../assets/appLogo.png";


export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="main-header">
      <div className="header-container">
        {/* =================================================
            LOGO
        ================================================= */}

        <button
          type="button"
          className="header-logo"
          onClick={() => navigate("/home")}
        >
          <div className="logo-icon">
            <img src={appLogo} alt="FreshBasket" />
          </div>

          <div className="logo-text">
            <span className="app-name">Ecommerce App</span>
          </div>
        </button>

        {/* =================================================
            LOCATION
        ================================================= */}

        <HeaderLocation />

        {/* =================================================
            SEARCH
        ================================================= */}

        <div className="header-search">
          <Search className="search-icon" />

          <input type="text" placeholder="Search products, brands and more" />
        </div>

        {/* =================================================
            ACTIONS
        ================================================= */}

        <div className="header-actions">
          {/* =================================================
              ACCOUNT
          ================================================= */}

          <button
            type="button"
            className="header-action"
            onClick={() => navigate("/account")}
          >
            <UserRound className="action-icon" />

            <div className="action-text">
              <span>Hello</span>
              <strong>Account</strong>
            </div>
          </button>

          {/* =================================================
              MY ORDERS
          ================================================= */}

          <button
            type="button"
            className="header-action orders-action"
            onClick={() => navigate("/orders")}
          >
            <Package className="action-icon" />

            <div className="action-text">
              <span>My</span>
              <strong>Orders</strong>
            </div>
          </button>

          {/* =================================================
              CART
          ================================================= */}

          <button
            type="button"
            className="header-action cart-action"
            onClick={() => navigate("/cart")}
          >
            <ShoppingCart className="action-icon" />

            <div className="action-text">
              <span>Your</span>
              <strong>Cart</strong>
            </div>

            <span className="cart-count">0</span>
          </button>
        </div>
      </div>
    </header>
  );
}
