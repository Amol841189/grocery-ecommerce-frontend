export default function ProductPrice({ product }) {
  const hasDiscount =
    product.discountPrice != null &&
    Number(product.discountPrice) < Number(product.price);

  if (!hasDiscount) {
    return (
      <div className="price-container">
        <span className="selling-price">
          ₹{product.price}
        </span>
      </div>
    );
  }

  return (
    <div className="price-container">
      <span className="selling-price">
        ₹{product.discountPrice}
      </span>

      <span className="original-price">
        ₹{product.price}
      </span>
    </div>
  );
}