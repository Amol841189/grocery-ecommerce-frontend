import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import Header from "../../components/Header/Header";
import { getProductById } from "../../services/productService";
import { getImageUrl } from "../../config/api";

import "./ProductDetails.css";

const DEFAULT_IMAGE = "/default-product.png";

export default function ProductDetails() {
  const { productId } = useParams();

  const navigate = useNavigate();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  // ==========================================
  // LOAD PRODUCT
  // ==========================================

  useEffect(() => {
    loadProduct();
  }, [productId]);

  const loadProduct = async () => {
    try {
      setLoading(true);

      setError("");

      const data = await getProductById(productId);

      setProduct(data);
    } catch (error) {
      console.error(error);

      setError(error.message || "Unable to load product");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <>
        <Header />

        <div className="product-details-loading">Loading product...</div>
      </>
    );
  }

  // ==========================================
  // ERROR
  // ==========================================

  if (error || !product) {
    return (
      <>
        <Header />

        <div className="product-details-error">
          <h2>Product not found</h2>

          <p>{error}</p>

          <button onClick={() => navigate("/products")}>
            Back to Products
          </button>
        </div>
      </>
    );
  }

  // ==========================================
  // IMAGE
  // ==========================================

  const imageUrl = getImageUrl(product.imageUrl) || DEFAULT_IMAGE;

  // ==========================================
  // DISCOUNT
  // ==========================================

  const hasDiscount =
    product.discountPrice != null && product.discountPrice < product.price;

  const discountPercentage = hasDiscount
    ? Math.round(
        ((product.price - product.discountPrice) / product.price) * 100,
      )
    : 0;

  return (
    <div className="product-details-page">
      <Header />

      <main className="product-details-container">
        {/* =================================
                    BACK
                ================================= */}

        <button className="back-button" onClick={() => navigate("/products")}>
          ← Back to Products
        </button>

        {/* =================================
                    PRODUCT
                ================================= */}

        <div className="product-details-card">
          {/* =================================
                        IMAGE SECTION
                    ================================= */}

          <div className="product-details-image">
            {hasDiscount && (
              <span className="details-discount">
                {discountPercentage}% OFF
              </span>
            )}

            <img
              src={imageUrl}
              alt={product.name || "Product"}
              onError={(event) => {
                event.currentTarget.src = DEFAULT_IMAGE;
              }}
            />
          </div>

          {/* =================================
                        INFORMATION
                    ================================= */}

          <div className="product-details-info">
            {/* BRAND */}

            <div className="details-brand">{product.brandName}</div>

            {/* NAME */}

            <h1>{product.name}</h1>

            {/* CATEGORY */}

            <div className="details-category">{product.categoryName}</div>

            {/* DESCRIPTION */}

            <p className="details-description">{product.description}</p>

            {/* UNIT */}

            <div className="details-unit">{product.unit}</div>

            {/* =================================
                            PRICE
                        ================================= */}

            <div className="details-price">
              {hasDiscount ? (
                <>
                  <span className="details-selling-price">
                    ₹{product.discountPrice}
                  </span>

                  <span className="details-original-price">
                    ₹{product.price}
                  </span>

                  <span className="details-off">{discountPercentage}% OFF</span>
                </>
              ) : (
                <span className="details-selling-price">₹{product.price}</span>
              )}
            </div>

            {/* =================================
                            STOCK
                        ================================= */}

            <div
              className={
                product.inStock
                  ? "details-stock available"
                  : "details-stock unavailable"
              }
            >
              {product.inStock
                ? `✓ ${product.quantity} available`
                : "Currently unavailable"}
            </div>

            {/* =================================
                            ADD BUTTON
                        ================================= */}

            {product.inStock ? (
              <button className="details-add-button">Add to Cart</button>
            ) : (
              <button className="details-add-button disabled" disabled>
                Out of Stock
              </button>
            )}

            {/* DELIVERY */}

            <div className="delivery-box">
              ⚡
              <div>
                <strong>10 minute delivery</strong>

                <span>Get this product delivered quickly</span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
