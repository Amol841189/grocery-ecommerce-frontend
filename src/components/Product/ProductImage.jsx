import { getImageUrl } from "../../config/api";

const DEFAULT_PRODUCT_IMAGE =
  "https://placehold.co/400x400/eaf7ea/238823?text=Grocery+Product";

export default function ProductImage({ product }) {
  const hasDiscount =
    product.discountPrice != null &&
    Number(product.discountPrice) < Number(product.price);

  const discountPercentage = hasDiscount
    ? Math.round(
        ((Number(product.price) -
          Number(product.discountPrice)) /
          Number(product.price)) *
          100
      )
    : 0;

  const imageUrl = getImageUrl(product.imageUrl) || DEFAULT_PRODUCT_IMAGE;

  return (
    <div className="product-image">
      {hasDiscount && (
        <span className="discount-badge">
          {discountPercentage}% OFF
        </span>
      )}

      <img
        src={imageUrl}
        alt={product.name || "Product"}
        onError={(event) => {
          event.currentTarget.src = DEFAULT_PRODUCT_IMAGE;
        }}
      />
    </div>
  );
}