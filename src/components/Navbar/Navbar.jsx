import "./Navbar.css";

const categories = [
  "All",
  "Fruits & Vegetables",
  "Dairy & Breakfast",
  "Rice & Atta",
  "Masala & Dry Fruits",
  "Salt & Sugar",
  "Biscuits & Cookies",
  "Snacks",
  "Beverages",
  "Personal Care",
  "Household",
];

export default function Navbar({
  selectedCategory,
  onCategoryChange,
}) {
  return (
    <nav className="navbar">

      <div className="navbar-inner">

        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={
              selectedCategory === category
                ? "nav-item active"
                : "nav-item"
            }
            onClick={() =>
              onCategoryChange?.(category)
            }
          >
            {category}
          </button>
        ))}

      </div>

    </nav>
  );
}