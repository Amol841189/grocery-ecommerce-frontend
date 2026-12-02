import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import Header from "../../components/Header/Header";
import ProductCard from "../../components/Product/ProductCard";
import MobileSubCategory from "./MobileSubCategory";
import SubCategorySidebar from "./SubCategorySidebar";

import CartDrawer from "../../pages/cart/CartDrawer";
import ViewCartButton from "../../pages/cart/ViewCartButton";
import { getCart } from "../../services/cartService";

import {
  getSubCategoriesByCategory,
} from "../../services/subCategoryService";

import {
  getProductsBySubCategory,
} from "../../services/productService";

import "./CategoryPage.css";

export default function CategoryPage() {
  const { categoryId } = useParams();

  const location = useLocation();

  const navigate = useNavigate();

  const categoryName = location.state?.categoryName || "Category";

  // =====================================================
  // SUBCATEGORIES
  // =====================================================

  const [subCategories, setSubCategories] = useState([]);

  const [loading, setLoading] = useState(true);

  // =====================================================
  // PRODUCTS
  // =====================================================

  const [products, setProducts] = useState([]);

  const [selectedSubCategory, setSelectedSubCategory] = useState(null);

  const [productsLoading, setProductsLoading] = useState(false);

  // =====================================================
  // ViewCart
  // =====================================================
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartRefresh, setCartRefresh] = useState(0);
  
  // =====================================================
  // LOAD CART
  // =====================================================

    useEffect(() => {

      async function loadCart() {

        try {

          const cart = await getCart();

          setCartItems(cart?.items || []);

        } catch (error) {

          console.error(
            "Failed to load cart:",
            error
          );

          setCartItems([]);

        }

      }

      loadCart();

    }, [cartRefresh]);


    // =====================================================
    // CART ITEM COUNT
    // =====================================================

    const cartItemCount = cartItems.reduce(
      (total, item) =>
        total + Number(item.quantity || 0),
      0
    );


    // =====================================================
    // CART UPDATED
    // =====================================================

    function handleCartUpdated() {

      setCartRefresh(
        (previous) => previous + 1
      );

    }

  // =====================================================
  // LOAD SUBCATEGORIES
  // =====================================================

  useEffect(() => {
    async function loadSubCategories() {
      try {
        setLoading(true);

        const data = await getSubCategoriesByCategory(categoryId);

        console.log("Subcategories:", data);

        setSubCategories(data || []);
      } catch (error) {
        console.error("Failed to load subcategories:", error);
      } finally {
        setLoading(false);
      }
    }

    loadSubCategories();
  }, [categoryId]);


  

  

  async function handleSubCategoryClick(subCategoryId) {
    try {
      console.log("Clicked SubCategory ID:", subCategoryId);

      setSelectedSubCategory(subCategoryId);

      setProductsLoading(true);

      const data = await getProductsBySubCategory(subCategoryId);

      console.log("Products API Response:", data);

      setProducts(data || []);
    } catch (error) {
      console.error("Failed to load products:", error);

      setProducts([]);
    } finally {
      setProductsLoading(false);
    }
  }
  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <>
        <Header />

        <div className="category-loading">Loading subcategories...</div>
      </>
    );
  }

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <>
      <Header />
      <div className="category-breadcrumb">
        <button type="button" onClick={() => navigate("/")}>
          Home
        </button>

        <span>›</span>

        <strong>{categoryName}</strong>
      </div>

      <main className="category-page">
      {/* MOBILE ONLY */}

        <MobileSubCategory
          subCategories={subCategories}
          selectedSubCategory={selectedSubCategory}
          onSubCategoryClick={handleSubCategoryClick}
        />


        <div className="category-layout">

          {/* DESKTOP SIDEBAR */}

         <SubCategorySidebar
            subCategories={subCategories}
            selectedSubCategory={selectedSubCategory}
            onSelect={handleSubCategoryClick}
          />


          {/* PRODUCTS */}
          {/* =============================================
              RIGHT SIDE
          ============================================= */}

          <section className="category-content">

            {/* =================================================
                PRODUCTS HEADER
            ================================================= */}

            <div className="category-products-header">

              <h1>

                {selectedSubCategory
                  ? subCategories.find(
                      (subCategory) =>
                        subCategory.subCategoryId ===
                        selectedSubCategory
                    )?.name
                  : "Select a subcategory"}

              </h1>

              {selectedSubCategory &&
                !productsLoading && (

                  <span>
                    {products.length} products
                  </span>

              )}

            </div>


            {/* =================================================
                LOADING
            ================================================= */}

            {productsLoading && (

              <div className="products-loading">
                Loading products...
              </div>

            )}


            {/* =================================================
                NO SUBCATEGORY
            ================================================= */}

            {!productsLoading &&
              !selectedSubCategory && (

                <div className="products-empty">

                  <h2>
                    Select a subcategory
                  </h2>

                  <p>
                    Choose a subcategory from the
                    left to view products.
                  </p>

                </div>

            )}


            {/* =================================================
                NO PRODUCTS
            ================================================= */}

            {!productsLoading &&
              selectedSubCategory &&
              products.length === 0 && (

                <div className="products-empty">

                  <h2>
                    No products found
                  </h2>

                  <p>
                    There are no products available
                    in this subcategory.
                  </p>

                </div>

            )}


            {/* =================================================
                PRODUCTS
            ================================================= */}

            {!productsLoading &&
              products.length > 0 && (

                <div className="category-product-grid">

                  {products.map((product) => (

                    <ProductCard
                      key={product.productId}
                      product={product}
                      cartItems={cartItems}
                      onCartUpdated={handleCartUpdated}
                    />

                  ))}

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
              onClick={() => setCartOpen(true)}
            />


            {/* =================================================
                      CART DRAWER
                  ================================================= */}

            <CartDrawer
              open={cartOpen}
              onClose={() => setCartOpen(false)}
              onCartUpdated={handleCartUpdated}
            />
    </>
  );
}
