import "./ProductCard.css";

import ProductImage from "./ProductImage";
import ProductPrice from "./ProductInfo/ProductPrice";
import CartQuantityControl from "./ProductInfo/CartQuantityControl";

import useProductCart from "./useProductCart";

export default function ProductCard({
  product,
  cartItems,
  onCartUpdated,
  cartRefresh,
}) {
  const { quantity, updating, handleAdd, increase, decrease } = useProductCart(
    product.productId,
    cartItems,
    onCartUpdated,
    cartRefresh,
    product.quantity,
  );

  return (
    <div className="product-card">
      <ProductImage product={product} />

      <div className="delivery-time">⚡ 10 MINS</div>

      <div className="product-info">
        <div className="product-brand">{product.brandName}</div>

        <h3 className="product-name">{product.name}</h3>

        <p className="product-description">{product.description}</p>

        <div className="product-unit">{product.unit}</div>

        <div className="product-bottom">
          <ProductPrice product={product} />

          {product.inStock ? (
            <CartQuantityControl
              quantity={quantity}
              updating={updating}
              onAdd={handleAdd}
              onIncrease={increase}
              onDecrease={decrease}
            />
          ) : (
            <button type="button" className="out-stock-button" disabled>
              OUT OF STOCK
            </button>
          )}
        </div>

        <div
          className={product.inStock ? "stock available" : "stock unavailable"}
        >
          {product.inStock
            ? `${product.quantity} available`
            : "Currently unavailable"}
        </div>
      </div>
    </div>
  );
}
