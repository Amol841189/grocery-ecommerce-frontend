import "./Sidebar.css";

export default function Sidebar({
  categories = [],
  brands = [],
  selectedCategory,
  selectedBrand,
  inStockOnly,

  onCategoryChange,
  onBrandChange,
  onStockChange,
}) {
  return (
    <aside className="sidebar">

      {/* =================================================
          CATEGORIES
      ================================================= */}

      <div className="sidebar-section">

        <h3 className="sidebar-title">
          Categories
        </h3>

        <div className="sidebar-options">

          <button
            type="button"
            className={
              !selectedCategory
                ? "sidebar-option active"
                : "sidebar-option"
            }
            onClick={() =>
              onCategoryChange?.("")
            }
          >
            <span>All Products</span>
          </button>

          {categories.map((category) => {

            const categoryId =
              category.categoryId ||
              category.id;

            const categoryName =
              category.name;

            return (
              <button
                key={categoryId}
                type="button"
                className={
                  selectedCategory === categoryId
                    ? "sidebar-option active"
                    : "sidebar-option"
                }
                onClick={() =>
                  onCategoryChange?.(categoryId)
                }
              >
                <span>{categoryName}</span>
              </button>
            );
          })}

        </div>

      </div>

      {/* =================================================
          BRANDS
      ================================================= */}

      {brands.length > 0 && (
        <div className="sidebar-section">

          <h3 className="sidebar-title">
            Brands
          </h3>

          <div className="sidebar-options">

            <button
              type="button"
              className={
                !selectedBrand
                  ? "sidebar-option active"
                  : "sidebar-option"
              }
              onClick={() =>
                onBrandChange?.("")
              }
            >
              All Brands
            </button>

            {brands.map((brand) => {

              const brandId =
                brand.brandId ||
                brand.id;

              return (
                <button
                  key={brandId}
                  type="button"
                  className={
                    selectedBrand === brandId
                      ? "sidebar-option active"
                      : "sidebar-option"
                  }
                  onClick={() =>
                    onBrandChange?.(brandId)
                  }
                >
                  {brand.name}
                </button>
              );
            })}

          </div>

        </div>
      )}

      {/* =================================================
          STOCK FILTER
      ================================================= */}

      <div className="sidebar-section">

        <h3 className="sidebar-title">
          Availability
        </h3>

        <label className="stock-filter">

          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(event) =>
              onStockChange?.(
                event.target.checked
              )
            }
          />

          <span>
            In Stock Only
          </span>

        </label>

      </div>

    </aside>
  );
}