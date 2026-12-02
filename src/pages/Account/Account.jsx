import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import {
  UserRound,
  Package,
  MapPin,
  CreditCard,
  HelpCircle,
  ChevronRight,
  LogOut,
  Pencil,
} from "lucide-react";

import Header from "../../components/Header/Header";
import { getUserById } from "../../services/userService";
import { logoutUser } from "../../services/auth/authService";
import { getUserId, logout } from "../../utils/auth";

import "./Account.css";

export default function Account() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadUser = async () => {
      try {
        const userId = getUserId();

        if (!userId) {
          navigate("/login", { replace: true });
          return;
        }

        const data = await getUserById(userId);

        setUser(data);
      } catch (error) {
        console.error("Failed to load user:", error);

        setError(error.message);

        // If JWT is expired/invalid, send user to login
        if (error.message.includes("401") || error.message.includes("403")) {
          logout();
          navigate("/login", { replace: true });
        }
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [navigate]);

  async function handleLogout() {
    const confirmed = window.confirm("Are you sure you want to logout?");

    if (!confirmed) {
      return;
    }

    try {
      // Logout from backend
      await logoutUser();
    } finally {
      // Redirect to login
      navigate("/login", {
        replace: true,
      });
    }
  }

  if (loading) {
    return (
      <>
        <Header />

        <main className="account-page">
          <div className="account-page-header">
            <h1>My Account</h1>
            <p>Loading your account...</p>
          </div>
        </main>
      </>
    );
  }

  if (error && !user) {
    return (
      <>
        <Header />

        <main className="account-page">
          <div className="account-page-header">
            <h1>My Account</h1>
            <p>{error}</p>
          </div>
        </main>
      </>
    );
  }
  return (
    <>
      <Header />

      <main className="account-page">
        {/* =================================================
            PAGE HEADER
        ================================================= */}

        <div className="account-page-header">
          <h1>My Account</h1>

          <p>Manage your profile, orders and account settings.</p>
        </div>

        {/* =================================================
            PROFILE
        ================================================= */}

        {/* =================================================
    PROFILE CARD
================================================= */}

        <section className="account-profile-card">
          <div className="account-profile-left">
            {/* AVATAR */}
            <div className="account-avatar">
              <UserRound size={27} strokeWidth={1.8} />
            </div>

            {/* PROFILE DETAILS */}
            <div className="account-profile-info">
              <span className="account-profile-label">Account</span>

              <h2>{user.name}</h2>

              <div className="account-contact-row">
                <span>{user.mobileNumber}</span>

                <span className="contact-divider">•</span>

                <span>{user.email}</span>
              </div>
            </div>
          </div>

          {/* EDIT */}

          <button type="button" className="edit-profile-button">
            <Pencil size={15} strokeWidth={1.8} />

            <span>Edit Profile</span>
          </button>
        </section>

        {/* =================================================
            ACCOUNT OPTIONS
        ================================================= */}

        <section className="account-options">
          {/* ORDERS */}

          <button
            type="button"
            className="account-option-card"
            onClick={() => navigate("/orders")}
          >
            <div className="account-option-icon">
              <Package size={21} />
            </div>

            <div className="account-option-content">
              <h3>My Orders</h3>

              <p>View and track your orders</p>
            </div>

            <ChevronRight className="account-option-arrow" size={19} />
          </button>

          {/* ADDRESSES */}

          <button
            type="button"
            className="account-option-card"
            onClick={() => navigate("/addresses")}
          >
            <div className="account-option-icon">
              <MapPin size={21} />
            </div>

            <div className="account-option-content">
              <h3>Delivery Addresses</h3>

              <p>Manage your saved addresses</p>
            </div>

            <ChevronRight className="account-option-arrow" size={19} />
          </button>

          {/* PAYMENT */}

          <button
            type="button"
            className="account-option-card"
            onClick={() => navigate("/payment-methods")}
          >
            <div className="account-option-icon">
              <CreditCard size={21} />
            </div>

            <div className="account-option-content">
              <h3>Payment Methods</h3>

              <p>Manage your payment options</p>
            </div>

            <ChevronRight className="account-option-arrow" size={19} />
          </button>

          {/* HELP */}

          <button
            type="button"
            className="account-option-card"
            onClick={() => navigate("/help")}
          >
            <div className="account-option-icon">
              <HelpCircle size={21} />
            </div>

            <div className="account-option-content">
              <h3>Help & Support</h3>

              <p>Get help with your orders</p>
            </div>

            <ChevronRight className="account-option-arrow" size={19} />
          </button>
        </section>

        {/* =================================================
            LOGOUT
        ================================================= */}

        <section className="account-logout-section">
          <button
            type="button"
            className="account-logout-button"
            onClick={handleLogout}
          >
            <LogOut size={18} />
            Logout
          </button>
        </section>
      </main>
    </>
  );
}
