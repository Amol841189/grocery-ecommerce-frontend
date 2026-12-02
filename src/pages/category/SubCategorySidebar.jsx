import "./SubCategorySidebar.css";

export default function SubCategorySidebar({
  subCategories,
  selectedSubCategory,
  onSelect,
}) {
  return (
    <aside className="subcategory-sidebar">

      <h3>
        Subcategories
      </h3>

      {/* ALL */}

      {/* <button
        type="button"
        className={
          selectedSubCategory === null
            ? "subcategory-item active"
            : "subcategory-item"
        }
        onClick={() => onSelect(null)}
      >
        All
      </button> */}


      {/* SUBCATEGORIES */}

      {subCategories.map((subCategory) => (

        <button
          type="button"
          key={subCategory.subCategoryId}
          className={
            selectedSubCategory ===
            subCategory.subCategoryId
              ? "subcategory-item active"
              : "subcategory-item"
          }
          onClick={() =>
            onSelect(
              subCategory.subCategoryId
            )
          }
        >
          {subCategory.name}
        </button>

      ))}

    </aside>
  );
}