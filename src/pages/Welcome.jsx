import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  ShoppingBasket,
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  Leaf,
} from "lucide-react";

import "./Welcome.css";

export default function Welcome() {

  const navigate = useNavigate();

  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {

    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 4500);

    return () => clearTimeout(timer);

  }, []);


  /* =====================================================
     DEVELOPER INTRO
  ===================================================== */

  if (showIntro) {

    return (
      <main className="welcome-intro-page">

        <div className="intro-glow intro-glow-one"></div>
        <div className="intro-glow intro-glow-two"></div>


        <div className="welcome-intro-card">

          {/* LOGO */}

          <div className="intro-logo">

            <ShoppingBasket
              size={38}
              strokeWidth={1.7}
            />

          </div>


          {/* APP NAME */}

          <h1 className="intro-app-name">
            FreshBasket
          </h1>

          <p className="intro-tagline">
            Everything you need. All in one basket.
          </p>


          {/* DEVELOPER */}

          <div className="intro-developer">

            <span>
              Designed & Developed by
            </span>

            <strong>
              Dnyaneshwar Chaudhari
            </strong>

          </div>


          {/* LOADING */}

          <div className="intro-loading">

            <div className="intro-loading-bar"></div>

          </div>

          <p className="intro-loading-text">
            Preparing your shopping experience...
          </p>

        </div>

      </main>
    );
  }


  /* =====================================================
     YOUR EXISTING WELCOME PAGE
  ===================================================== */

  return (
    <main className="welcome-page">

      {/* =================================================
          BACKGROUND
      ================================================= */}

      <div className="welcome-glow welcome-glow-one"></div>
      <div className="welcome-glow welcome-glow-two"></div>


      {/* =================================================
          HEADER
      ================================================= */}

      <header className="welcome-header">

        <div className="welcome-brand">

          <div className="welcome-brand-icon">
            <ShoppingBasket size={21} strokeWidth={1.8} />
          </div>

          <div>
            <span className="welcome-brand-name">
              FreshBasket
            </span>

            <span className="welcome-brand-tagline">
              Freshness delivered
            </span>
          </div>

        </div>

        <button
          type="button"
          className="welcome-login-button"
          onClick={() => navigate("/")}
        >
          Continue
        </button>

      </header>


      {/* =================================================
          HERO
      ================================================= */}

      <section className="welcome-hero">

        <div className="welcome-content">

          <div className="welcome-badge">
            <Sparkles size={14} />

            <span>
              Fresh groceries, made simple
            </span>
          </div>


          <h1>
            Everything fresh.
            <br />

            <span>
              Delivered to you.
            </span>
          </h1>


          <p className="welcome-description">
            Shop fresh groceries, everyday essentials and
            quality products from one simple place.
          </p>


          <div className="welcome-actions">

            <button
              type="button"
              className="welcome-primary-button"
              onClick={() => navigate("/products")}
            >
              <span>Start Shopping</span>

              <ArrowRight
                size={17}
                strokeWidth={2}
              />
            </button>


            <button
              type="button"
              className="welcome-secondary-button"
              onClick={() => navigate("/")}
            >
              Explore FreshBasket
            </button>

          </div>


          <div className="welcome-trust">

            <div className="trust-item">

              <div className="trust-icon">
                <Leaf size={16} />
              </div>

              <div>
                <strong>Fresh Products</strong>
                <span>Quality checked</span>
              </div>

            </div>


            <div className="trust-item">

              <div className="trust-icon">
                <Truck size={16} />
              </div>

              <div>
                <strong>Fast Delivery</strong>
                <span>At your doorstep</span>
              </div>

            </div>


            <div className="trust-item">

              <div className="trust-icon">
                <ShieldCheck size={16} />
              </div>

              <div>
                <strong>Secure Shopping</strong>
                <span>Safe & reliable</span>
              </div>

            </div>

          </div>

        </div>


        <div className="welcome-visual">

          <div className="glass-orbit orbit-one"></div>
          <div className="glass-orbit orbit-two"></div>


          <div className="welcome-product-glass">

            <div className="product-glass-top">

              <span>
                Fresh Picks
              </span>

              <span className="product-glass-dot"></span>

            </div>


            <div className="welcome-product-icon">
              🥬
            </div>


            <h3>
              Fresh Vegetables
            </h3>

            <p>
              Naturally fresh. Everyday goodness.
            </p>


            <div className="product-glass-items">

              <div>🍎</div>
              <div>🥕</div>
              <div>🥦</div>
              <div>🍅</div>

            </div>

          </div>


          <div className="floating-card floating-card-one">

            <div className="floating-icon">
              <Truck size={16} />
            </div>

            <div>
              <strong>Fast Delivery</strong>
              <span>Fresh at your door</span>
            </div>

          </div>


          <div className="floating-card floating-card-two">

            <span className="floating-rating">
              ★
            </span>

            <div>
              <strong>Fresh & Trusted</strong>
              <span>Quality you can trust</span>
            </div>

          </div>

        </div>

      </section>


      <footer className="welcome-footer">

        <span>
          © 2026 FreshBasket
        </span>

        <span>
          Fresh groceries. Simple shopping.
        </span>

      </footer>

    </main>
  );
}