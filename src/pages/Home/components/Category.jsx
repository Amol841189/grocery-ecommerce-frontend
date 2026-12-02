import defaultCategoryImage from "../../../assets/coldrinks.webp";
import "./css/Category.css";

export default function Category({
  image,
  name,
  categoryId,
  onClick,
}) {

  return (
    <div
      className="home-category"
      onClick={() => onClick(categoryId, name)}
    >

      <div className="category-image">

        <img
          src={image || defaultCategoryImage}
          alt={name}
          onError={(event) => {
            event.currentTarget.src = defaultCategoryImage;
          }}
        />

      </div>

      <span>
        {name}
      </span>

    </div>
  );
}
