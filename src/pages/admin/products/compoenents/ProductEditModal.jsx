import { useEffect, useState } from "react";

import {
  X,
  Save,
  RefreshCw,
  ImagePlus,
} from "lucide-react";

import {
  getProductById,
  updateProduct,
} from "../../../../services/productService";

import { API_BASE_URL } from "../../../../config/api";

import "./ProductEditModal.css";

const DEFAULT_PRODUCT_IMAGE =
  "https://placehold.co/400x400/eaf7ea/238823?text=Product";

export default function ProductEditModal({
  productId,
  onClose,
  onUpdated,
}) {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [product, setProduct] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [discountPrice, setDiscountPrice] = useState("");
  const [unit, setUnit] = useState("");
  const [quantity, setQuantity] = useState("");

  const [subCategoryId, setSubCategoryId] =
    useState("");

  const [brandId, setBrandId] =
    useState("");

  const [image, setImage] = useState(null);

  const [imagePreview, setImagePreview] =
    useState("");

  // =====================================================
  // LOAD PRODUCT
  // =====================================================

  useEffect(() => {
    loadProduct();
  }, [productId]);

  async function loadProduct() {
    try {
      setLoading(true);

      const data =
        await getProductById(productId);

      console.log(
        "Edit Product:",
        data
      );

      setProduct(data);

      setName(data.name || "");
      setDescription(data.description || "");
      setPrice(data.price ?? "");
      setDiscountPrice(
        data.discountPrice ?? ""
      );
      setUnit(data.unit || "");
      setQuantity(data.quantity ?? "");

      setSubCategoryId(
        data.subCategoryId || ""
      );

      setBrandId(
        data.brandId || ""
      );

      if (data.imageUrl) {
        setImagePreview(
          data.imageUrl.startsWith("http")
            ? data.imageUrl
            : `${API_BASE_URL}${data.imageUrl}`
        );
      } else {
        setImagePreview(
          DEFAULT_PRODUCT_IMAGE
        );
      }

    } catch (error) {

      console.error(
        "Failed to load product:",
        error
      );

      alert(
        error.message ||
        "Failed to load product."
      );

      onClose();

    } finally {

      setLoading(false);

    }
  }

  // =====================================================
  // IMAGE CHANGE
  // =====================================================

  function handleImageChange(event) {
    const selectedImage =
      event.target.files?.[0];

    if (!selectedImage) {
      return;
    }

    setImage(selectedImage);

    const previewUrl =
      URL.createObjectURL(selectedImage);

    setImagePreview(previewUrl);
  }

  // =====================================================
  // SAVE
  // =====================================================

  async function handleSave(event) {
    event.preventDefault();

    if (!name.trim()) {
      alert("Product name is required.");
      return;
    }

    if (!price) {
      alert("Product price is required.");
      return;
    }

    if (!subCategoryId) {
      alert("Subcategory is required.");
      return;
    }

    if (!brandId) {
      alert("Brand is required.");
      return;
    }

    try {
      setSaving(true);

      const productData = {
        name: name.trim(),
        description: description.trim(),
        price,
        discountPrice,
        unit: unit.trim(),
        subCategoryId,
        brandId,
        quantity,
      };

      const updatedProduct =
        await updateProduct(
          productId,
          productData,
          image
        );

      console.log(
        "Updated Product:",
        updatedProduct
      );

      alert(
        "Product updated successfully."
      );

      onUpdated(updatedProduct);

      onClose();

    } catch (error) {

      console.error(
        "Failed to update product:",
        error
      );

      alert(
        error.message ||
        "Failed to update product."
      );

    } finally {

      setSaving(false);

    }
  }

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="product-modal-overlay">

        <div className="product-edit-modal loading">

          <RefreshCw
            size={22}
            className="loading-icon"
          />

          <span>
            Loading product...
          </span>

        </div>

      </div>
    );
  }

  return (
    <div
      className="product-modal-overlay"
      onMouseDown={(event) => {
        if (
          event.target ===
          event.currentTarget &&
          !saving
        ) {
          onClose();
        }
      }}
    >

      <div className="product-edit-modal">

        {/* =================================================
            HEADER
        ================================================= */}

        <div className="product-modal-header">

          <div>
            <span className="product-modal-label">
              PRODUCT MANAGEMENT
            </span>

            <h2>
              Edit Product
            </h2>

            <p>
              Update product information and inventory.
            </p>
          </div>

          <button
            type="button"
            className="product-modal-close"
            onClick={onClose}
            disabled={saving}
          >
            <X size={18} />
          </button>

        </div>


        {/* =================================================
            FORM
        ================================================= */}

        <form
          className="product-edit-form"
          onSubmit={handleSave}
        >

          {/* =================================================
              IMAGE
          ================================================= */}

          <div className="product-image-section">

            <div className="product-image-preview">

              <img
                src={
                  imagePreview ||
                  DEFAULT_PRODUCT_IMAGE
                }
                alt={name}
                onError={(event) => {
                  event.currentTarget.src =
                    DEFAULT_PRODUCT_IMAGE;
                }}
              />

            </div>

            <div className="product-image-content">

              <strong>
                Product Image
              </strong>

              <span>
                Existing image is shown above.
                Select a new image to replace it.
              </span>

              <label className="product-image-button">

                <ImagePlus size={15} />

                Change Image

                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleImageChange}
                  disabled={saving}
                  hidden
                />

              </label>

              {image && (
                <small>
                  New image selected: {image.name}
                </small>
              )}

            </div>

          </div>


          {/* =================================================
              BASIC DETAILS
          ================================================= */}

          <div className="product-form-grid">

            <div className="product-form-field full">

              <label>
                Product Name
              </label>

              <input
                type="text"
                value={name}
                onChange={(event) =>
                  setName(event.target.value)
                }
                disabled={saving}
              />

            </div>


            <div className="product-form-field full">

              <label>
                Description
              </label>

              <textarea
                rows={3}
                value={description}
                onChange={(event) =>
                  setDescription(
                    event.target.value
                  )
                }
                disabled={saving}
              />

            </div>


            {/* PRICE */}

            <div className="product-form-field">

              <label>
                Price
              </label>

              <input
                type="number"
                min="0"
                step="0.01"
                value={price}
                onChange={(event) =>
                  setPrice(event.target.value)
                }
                disabled={saving}
              />

            </div>


            {/* DISCOUNT */}

            <div className="product-form-field">

              <label>
                Discount Price
              </label>

              <input
                type="number"
                min="0"
                step="0.01"
                value={discountPrice}
                onChange={(event) =>
                  setDiscountPrice(
                    event.target.value
                  )
                }
                disabled={saving}
              />

            </div>


            {/* UNIT */}

            <div className="product-form-field">

              <label>
                Unit
              </label>

              <input
                type="text"
                value={unit}
                onChange={(event) =>
                  setUnit(event.target.value)
                }
                placeholder="e.g. 1 kg"
                disabled={saving}
              />

            </div>


            {/* QUANTITY */}

            <div className="product-form-field">

              <label>
                Quantity
              </label>

              <input
                type="number"
                min="0"
                value={quantity}
                onChange={(event) =>
                  setQuantity(event.target.value)
                }
                disabled={saving}
              />

            </div>


            {/* SUBCATEGORY */}

            <div className="product-form-field">

              <label>
                Subcategory
              </label>

              <input
                type="text"
                value={
                  product?.subCategoryName || "-"
                }
                disabled
              />

              <small>
                ID: {subCategoryId || "-"}
              </small>

            </div>


            {/* BRAND */}

            <div className="product-form-field">

              <label>
                Brand
              </label>

              <input
                type="text"
                value={
                  product?.brandName || "-"
                }
                disabled
              />

              <small>
                ID: {brandId || "-"}
              </small>

            </div>

          </div>


          {/* =================================================
              ACTIONS
          ================================================= */}

          <div className="product-modal-actions">

            <button
              type="button"
              className="product-modal-cancel"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="product-modal-save"
              disabled={saving}
            >

              {saving ? (
                <>
                  <RefreshCw
                    size={15}
                    className="loading-icon"
                  />

                  Saving...
                </>
              ) : (
                <>
                  <Save size={15} />

                  Save Changes
                </>
              )}

            </button>

          </div>

        </form>

      </div>

    </div>
  );
}