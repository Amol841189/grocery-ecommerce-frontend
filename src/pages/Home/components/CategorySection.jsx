import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import Category from "./Category";

import "./css/CategorySection.css";

export default function CategorySection() {

  const categoryRef = useRef(null);

  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const navigate = useNavigate();



  function handleCategoryClick(categoryId, categoryName) {
    navigate(`/category/${categoryId}`, {
      state: {
        categoryName,
      },
    });
  }
  // =====================================================
  // CHECK SCROLL POSITION
  // =====================================================

  function checkScroll() {

    const element = categoryRef.current;

    if (!element) return;

    const atStart = element.scrollLeft <= 5;

    const atEnd =
      element.scrollLeft + element.clientWidth >=
      element.scrollWidth - 5;

    setShowLeft(!atStart);
    setShowRight(!atEnd);
  }


  // =====================================================
  // SCROLL
  // =====================================================

  function scrollLeft() {

    categoryRef.current?.scrollBy({
      left: -500,
      behavior: "smooth",
    });

  }


  function scrollRight() {

    categoryRef.current?.scrollBy({
      left: 500,
      behavior: "smooth",
    });

  }


  // =====================================================
  // LISTEN FOR SCROLL
  // =====================================================

  useEffect(() => {

    const element = categoryRef.current;

    if (!element) return;

    checkScroll();

    element.addEventListener(
      "scroll",
      checkScroll,
      { passive: true }
    );

    window.addEventListener(
      "resize",
      checkScroll
    );

    return () => {

      element.removeEventListener(
        "scroll",
        checkScroll
      );

      window.removeEventListener(
        "resize",
        checkScroll
      );

    };

  }, []);


  return (
    <section className="home-section">

      <div className="section-title">

        <h2>
          Shop by Category
        </h2>

        <button type="button">
          See All
        </button>

      </div>


      <div className="category-wrapper">


        {/* =================================================
            LEFT BUTTON
        ================================================= */}

        {showLeft && (
          <button
            type="button"
            className="category-arrow category-arrow-left"
            onClick={scrollLeft}
            aria-label="Previous categories"
          >
            ‹
          </button>
        )}


        {/* =================================================
            CATEGORY LIST
        ================================================= */}

        <div
          className="category-scroll"
          ref={categoryRef}
        >

          <Category
            categoryId="CAT-9C2D6A0FDFAC"
            image="/categories/atta-rice-meals.webp"
            name="Fruits"
            onClick={handleCategoryClick}
            />

          
          <Category
            categoryId="CAT-520EEAB41306"
            image="/categories/Rin-Matic-Top-Load-Detergent-Liquid-Pouch.webp"
            name="Cleanning Essentials"
            onClick={handleCategoryClick}
            />


          <Category
            categoryId="CAT-F6F48A8FD8D4"
            image="/categories/cookies-biscuits.webp"
            name="Cookies & Biscuits"
            onClick={handleCategoryClick}
          />

          <Category
            categoryId="CAT-BFB5F77DE97C"
            image="/categories/tea.webp"
            name="Tea , coffee & more"
            onClick={handleCategoryClick}
          />

          <Category
           categoryId="CAT-6D2A477C1705"
            image="/categories/Cadbury.webp"
            name="Sweet Cravings"
            onClick={handleCategoryClick}
          />

          <Category
            image="/categories/beverages.webp"
            name="Beverages"
          />

          <Category
            image="/categories/rice.webp"
            name="Rice"
          />

          <Category
            image="/categories/pond.webp"
            name="Personal Care"
          />

          <Category
            image="/categories/Tata.webp"
            name="Salt"
          />

          <Category
            image="/categories/cleaning.webp"
            name="Cleaning"
          />


        </div>


        {/* =================================================
            RIGHT BUTTON
        ================================================= */}

        {showRight && (
          <button
            type="button"
            className="category-arrow category-arrow-right"
            onClick={scrollRight}
            aria-label="Next categories"
          >
            ›
          </button>
        )}

      </div>

    </section>
  );
}