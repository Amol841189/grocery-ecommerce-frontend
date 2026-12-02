import "./MobileSubCategory.css";

const subCategoryImages = {
  atta: "/subcategories/atta.webp",
  oil: "/subcategories/oil.webp",
  rice: "/subcategories/rice.webp",
  dal: "/subcategories/dal.webp",
  pulses: "/subcategories/pulses.webp",
  snacks: "/subcategories/snacks.webp",
  beverages: "/subcategories/beverages.webp",
  dairy: "/subcategories/dairy.webp",
};

function getSubCategoryImage(name) {
  const key = name?.trim().toLowerCase();

  return subCategoryImages[key] || "/subcategories/default.webp";
}

export default function MobileSubCategory({
  subCategories,
  selectedSubCategory,
  onSubCategoryClick,
}) {
  return (
    <section className="mobile-subcategory">
      <div className="mobile-subcategory-header">
        <div>
          <h2>Explore Categories</h2>

          <p>Shop by category</p>
        </div>
      </div>

      <div className="mobile-subcategory-scroll">
        {subCategories.map((subCategory) => (
          <button
            key={subCategory.subCategoryId}
            type="button"
            className={
              selectedSubCategory === subCategory.subCategoryId
                ? "mobile-subcategory-card active"
                : "mobile-subcategory-card"
            }
            onClick={() => onSubCategoryClick(subCategory.subCategoryId)}
          >
            <div className="mobile-subcategory-image">
              
              <img
                src={getSubCategoryImage(subCategory.name)}
                alt={subCategory.name}
              />
            </div>

            <span>{subCategory.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
