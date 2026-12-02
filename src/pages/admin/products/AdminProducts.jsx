import { Fragment, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Package,
  RefreshCw,
  Download,
} from "lucide-react";

import { createPortal } from "react-dom";

import {
  getProducts,
  deleteProduct,
} from "../../../services/productService";
import { getImageUrl } from "../../../config/api";

import ProductEditModal from "./compoenents/ProductEditModal";

import "./ProductManagement.css";

const DEFAULT_PRODUCT_IMAGE =
  "https://placehold.co/100x100/eaf7ea/238823?text=Product";

export default function AdminProducts() {
  const navigate = useNavigate();

  const [products, setProducts] = useState([]);

  const [loading, setLoading] = useState(true);

  const [deletingId, setDeletingId] = useState(null);

  const [search, setSearch] = useState("");

  const [categoryFilter, setCategoryFilter] = useState("all");

  const [brandFilter, setBrandFilter] = useState("all");

  // Product ID currently being edited
  const [editingProductId, setEditingProductId] = useState(null);

  // =====================================================
  // PAGINATION
  // =====================================================

  const [currentPage, setCurrentPage] = useState(0);

  const pageSize = 10;

  // =====================================================
  // LOAD PRODUCTS
  // =====================================================

  useEffect(() => {
    loadProducts();
  }, []);

  async function loadProducts() {
    try {
      setLoading(true);

      const data = await getProducts();

      setProducts(data || []);
    } catch (error) {
      console.error("Failed to load products:", error);

      alert(error.message || "Unable to load products.");
    } finally {
      setLoading(false);
    }
  }

  // =====================================================
  // SEARCH
  // =====================================================

  const categories = [...new Set(
    products
      .map((product) =>
        product.categoryName || product.category?.name
      )
      .filter(Boolean)
  )].sort((firstCategory, secondCategory) =>
    firstCategory.localeCompare(secondCategory)
  );

  const brands = [...new Set(
    products
      .map((product) =>
        product.brandName || product.brand?.name
      )
      .filter(Boolean)
  )].sort((firstBrand, secondBrand) =>
    firstBrand.localeCompare(secondBrand)
  );

  const filteredProducts = products.filter((product) => {
    const searchText = search.toLowerCase().trim();
    const categoryName =
      product.categoryName || product.category?.name || "";
    const brandName =
      product.brandName || product.brand?.name || "";

    const matchesCategory =
      categoryFilter === "all" || categoryName === categoryFilter;
    const matchesBrand =
      brandFilter === "all" || brandName === brandFilter;

    if (!matchesCategory || !matchesBrand) {
      return false;
    }

    if (!searchText) {
      return true;
    }

    return (
      product.name?.toLowerCase().includes(searchText) ||
      product.brandName?.toLowerCase().includes(searchText) ||
      product.categoryName?.toLowerCase().includes(searchText) ||
      product.subCategoryName?.toLowerCase().includes(searchText) ||
      product.productId?.toLowerCase().includes(searchText)
    );
  });

  // =====================================================
  // PAGINATED PRODUCTS
  // =====================================================

  const totalProducts = filteredProducts.length;

  const totalPages = Math.ceil(totalProducts / pageSize);

  const startIndex = currentPage * pageSize;

  const endIndex = startIndex + pageSize;

  const paginatedProducts = filteredProducts.slice(
    startIndex,
    endIndex
  );
  // =====================================================
  // STOCK STATUS
  // =====================================================

  function getStockStatus(product) {
    const quantity = Number(
      product.quantity ??
      product.stockQuantity ??
      product.inventory?.quantity ??
      0
    );

    if (quantity <= 0) {
      return {
        label: "Out of Stock",
        className: "out-stock",
      };
    }

    if (quantity <= 10) {
      return {
        label: `Low Stock (${quantity})`,
        className: "low-stock",
      };
    }

    return {
      label: `In Stock (${quantity})`,
      className: "in-stock",
    };
  }

  // =====================================================
  // DELETE PRODUCT
  // =====================================================

  async function handleDelete(product) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(product.productId);

      await deleteProduct(product.productId);

      setProducts((previous) =>
        previous.filter(
          (item) => item.productId !== product.productId
        )
      );

      setCurrentPage((previousPage) => {
  const remainingProducts = products.filter(
    (item) => item.productId !== product.productId
  );

  const remainingFiltered = remainingProducts.filter((item) => {
    const categoryName =
      item.categoryName || item.category?.name || "";

    const brandName =
      item.brandName || item.brand?.name || "";

    return (
      (categoryFilter === "all" ||
        categoryName === categoryFilter) &&
      (brandFilter === "all" ||
        brandName === brandFilter)
    );
  });

  const newTotalPages = Math.ceil(
    remainingFiltered.length / pageSize
  );

  return Math.min(
    previousPage,
    Math.max(0, newTotalPages - 1)
  );
});

      alert("Product deleted successfully.");
    } catch (error) {
      console.error("Failed to delete product:", error);

      alert(
        error.message ||
        "Failed to delete product."
      );
    } finally {
      setDeletingId(null);
    }
  }

  // =====================================================
  // REFRESH
  // =====================================================

  async function handleRefresh() {
    await loadProducts();
  }

  function getExportRows() {
    return filteredProducts.map((product) => ({
      id: product.productId || "",
      name: product.name || "",
      category:
        product.categoryName || product.category?.name || "",
      brand: product.brandName || product.brand?.name || "",
      price: product.price ?? "",
      discountPrice: product.discountPrice ?? "",
      quantity:
        product.quantity ??
        product.stockQuantity ??
        product.inventory?.quantity ??
        0,
      status: getStockStatus(product).label,
    }));
  }

  function escapeCsvValue(value) {
    const text = String(value ?? "");

    return /[",\n]/.test(text)
      ? `"${text.replace(/"/g, '""')}"`
      : text;
  }

  function handleExportCsv() {
    const adminName = "Admin";
    const generatedAt = new Date().toLocaleString();
    const reportDetails = [
      ["FreshBasket Product Catalog"],
      ["Admin Name", adminName],
      ["Generated At", generatedAt],
      [
        "Category",
        categoryFilter === "all" ? "All" : categoryFilter,
      ],
      ["Brand", brandFilter === "all" ? "All" : brandFilter],
      ["Search", search.trim() || "All"],
      ["Product Count", filteredProducts.length],
      [],
    ];
    const headers = [
      "Product ID",
      "Product Name",
      "Category",
      "Brand",
      "Price",
      "Discount Price",
      "Quantity",
      "Status",
    ];
    const rows = getExportRows().map((product) => [
      product.id,
      product.name,
      product.category,
      product.brand,
      product.price,
      product.discountPrice,
      product.quantity,
      product.status,
    ]);
    const csv = [...reportDetails, headers, ...rows]
      .map((row) => row.map(escapeCsvValue).join(","))
      .join("\n");
    const blob = new Blob([`\ufeff${csv}`], {
      type: "text/csv;charset=utf-8;",
    });
    const downloadUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = downloadUrl;
    link.download = "products.csv";
    link.click();
    URL.revokeObjectURL(downloadUrl);
  }

  // =====================================================
  // PRODUCT UPDATED
  // =====================================================

  function handleProductUpdated(updatedProduct) {
    setProducts((previous) =>
      previous.map((product) =>
        product.productId === updatedProduct.productId
          ? {
            ...product,
            ...updatedProduct,
          }
          : product
      )
    );

    // Close modal
    setEditingProductId(null);
  }

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="admin-products-loading">
        <RefreshCw
          size={22}
          className="loading-icon"
        />

        <span>
          Loading products...
        </span>
      </div>
    );
  }

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="admin-products">

      {/* =================================================
          PAGE HEADER
      ================================================= */}

      <div className="admin-products-header">

        <div>

          <span className="admin-page-label">
            CATALOG MANAGEMENT
          </span>

          <h2>
            Products
          </h2>

          <p>
            Manage products in your FreshBasket store.
          </p>

        </div>

        <div className="admin-products-header-actions">

          <button
            type="button"
            className="product-export-button"
            onClick={handleExportCsv}
            disabled={!filteredProducts.length}
            title="Export filtered products as CSV"
          >
            <Download size={15} />
            <span>Export CSV</span>
          </button>

          {/* REFRESH */}

          <button
            type="button"
            className="product-refresh-button"
            onClick={handleRefresh}
            title="Refresh products"
          >
            <RefreshCw size={16} />
          </button>

          {/* ADD PRODUCT */}

          <button
            type="button"
            className="add-product-button"
            onClick={() =>
              navigate("/admin/products/new")
            }
          >
            <Plus
              size={17}
              strokeWidth={2}
            />

            <span>
              Add Product
            </span>
          </button>

        </div>

      </div>

      {/* =================================================
          TOOLBAR
      ================================================= */}

      <div className="admin-products-toolbar">

        <div className="product-search">

          <Search
            size={16}
            strokeWidth={1.8}
          />

          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setCurrentPage(0);
            }}
          />

        </div>

        <label className="product-category-filter">
          <span>Category</span>

          <select
            value={categoryFilter}
            onChange={(event) => {
              setCategoryFilter(event.target.value);
              setCurrentPage(0);
            }}
            aria-label="Filter products by category"
          >
            <option value="all">All categories</option>

            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label className="product-category-filter">
          <span>Brand</span>

          <select
            value={brandFilter}
            onChange={(event) => {
              setBrandFilter(event.target.value);
              setCurrentPage(0);
            }}
            aria-label="Filter products by brand"
          >
            <option value="all">All brands</option>

            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>
        </label>

        <div className="product-count">

          <Package size={15} />

          <span>
            {filteredProducts.length} Products
          </span>

        </div>

      </div>


      {/* =================================================
          EMPTY
      ================================================= */}

      {!filteredProducts.length ? (

        <div className="admin-products-empty">

          <Package size={32} />

          <h3>
            No products found
          </h3>

          <p>
            Try a different search or add a new product.
          </p>

        </div>

      ) : (

        /* =================================================
           TABLE
        ================================================= */
        <div className="admin-products-table-wrapper">

          <table className="admin-products-table">

            <thead>

              <tr>

                <th>
                  Product
                </th>

                <th>
                  Category
                </th>

                <th>
                  Brand
                </th>

                <th>
                  Price
                </th>

                <th>
                  Stock
                </th>

                <th>
                  Status
                </th>

                <th>
                  Action
                </th>

              </tr>

            </thead>


            <tbody>

              {paginatedProducts.map((product) => {

                const stock =
                  getStockStatus(product);

                const image =
                  getImageUrl(
                    product.imageUrl ||
                    product.image ||
                    product.productImage
                  ) || DEFAULT_PRODUCT_IMAGE;

                const price =
                  Number(product.price || 0);

                const discountPrice =
                  product.discountPrice != null
                    ? Number(product.discountPrice)
                    : null;

                const isDeleting =
                  deletingId === product.productId;

                return (

                  <tr
                    key={product.productId}
                  >

                    {/* PRODUCT */}

                    <td>

                      <div className="admin-product-info">

                        <div className="admin-product-image">

                          <img
                            src={image}
                            alt={product.name}
                            onError={(event) => {
                              event.currentTarget.src =
                                DEFAULT_PRODUCT_IMAGE;
                            }}
                          />

                        </div>


                        <div className="admin-product-name">

                          <strong>
                            {product.name}
                          </strong>

                          <span>
                            {product.productId}
                          </span>

                        </div>

                      </div>

                    </td>


                    {/* CATEGORY */}

                    <td>

                      <span className="table-text">

                        {product.categoryName ||
                          product.category?.name ||
                          "-"}

                      </span>

                    </td>


                    {/* BRAND */}

                    <td>

                      <span className="table-text">

                        {product.brandName ||
                          product.brand?.name ||
                          "-"}

                      </span>

                    </td>


                    {/* PRICE */}

                    <td>

                      <div className="product-price">

                        {discountPrice != null &&
                          discountPrice < price ? (

                          <>
                            <strong>
                              ₹{discountPrice}
                            </strong>

                            <del>
                              ₹{price}
                            </del>
                          </>

                        ) : (

                          <strong>
                            ₹{price}
                          </strong>

                        )}

                      </div>

                    </td>


                    {/* STOCK */}

                    <td>

                      <span className="stock-number">

                        {Number(
                          product.quantity ??
                          product.stockQuantity ??
                          product.inventory?.quantity ??
                          0
                        )}

                      </span>

                    </td>


                    {/* STATUS */}

                    <td>

                      <span
                        className={`stock-badge ${stock.className}`}
                      >
                        {stock.label}
                      </span>

                    </td>


                    {/* ACTION */}

                    <td>

                      <div className="product-actions">

                        {/* EDIT */}

                        <button
                          type="button"
                          className="product-edit-button"
                          title="Edit product"
                          onClick={() =>
                            setEditingProductId(
                              product.productId
                            )
                          }
                        >
                          <Pencil size={15} />
                        </button>


                        {/* DELETE */}

                        <button
                          type="button"
                          className="product-delete-button"
                          title="Delete product"
                          onClick={() =>
                            handleDelete(product)
                          }
                          disabled={isDeleting}
                        >

                          {isDeleting ? (

                            <RefreshCw
                              size={15}
                              className="loading-icon"
                            />

                          ) : (

                            <Trash2 size={15} />

                          )}

                        </button>

                      </div>

                    </td>

                  </tr>

                );
              })}

            </tbody>

          </table>

        </div>
      )}
      {/* =================================================
          PAGINATION
      ================================================= */}
      {totalPages > 1 && (

        <div className="admin-product-pagination">

          <div className="pagination-info">

            Showing {startIndex + 1}–
            {Math.min(endIndex, totalProducts)}
            {" "}of {totalProducts} products

          </div>

          <div className="pagination-controls">

            <button
              type="button"
              disabled={currentPage === 0}
              onClick={() =>
                setCurrentPage((previous) => previous - 1)
              }
            >
              Previous
            </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index
            )
              .filter(
                (page) =>
                  page === 0 ||
                  page === totalPages - 1 ||
                  Math.abs(page - currentPage) <= 1
              )
              .map((page, index, pages) => (

                <Fragment key={page}>

                  {index > 0 && page - pages[index - 1] > 1 && (
                    <span className="pagination-dots">...</span>
                  )}

                  <button
                    type="button"
                    className={
                      currentPage === page
                        ? "active-page"
                        : ""
                    }
                    onClick={() => setCurrentPage(page)}
                  >
                    {page + 1}
                  </button>

                </Fragment>

              ))}

            <button
              type="button"
              disabled={currentPage >= totalPages - 1}
              onClick={() =>
                setCurrentPage((previous) => previous + 1)
              }
            >
              Next
            </button>

          </div>

        </div>

      )}


   


      {/* =================================================
          FULL PAGE EDIT MODAL
      ================================================= */}

      {editingProductId &&
        createPortal(

          <ProductEditModal
            productId={editingProductId}

            onClose={() =>
              setEditingProductId(null)
            }

            onUpdated={handleProductUpdated}
          />,

          document.body
        )}

    </div>
  );
}