import ProductCard from "../../../components/Product/ProductCard";

export default function ProductSection({
  title,
  products,
  cartItems,
  onCartUpdated,
  cartRefresh,
  limit,
}) {

  const displayedProducts = limit
    ? products.slice(0, limit)
    : products;


  return (
    <section className="home-section">

      {/* =================================================
          SECTION HEADER
      ================================================= */}

      <div className="section-title">

        <h2>
          {title}
        </h2>

        {limit ? (

          <button type="button">
            See All
          </button>

        ) : (

          <span>
            {products.length} products
          </span>

        )}

      </div>


      {/* =================================================
          PRODUCTS
      ================================================= */}

      <div
        className={
          limit
            ? "product-scroll"
            : "home-product-grid"
        }
      >

        {displayedProducts.map((product) => (

          <ProductCard
            key={product.productId}
            product={product}
            cartItems={cartItems}
            onCartUpdated={onCartUpdated}
            cartRefresh={cartRefresh}
          />

        ))}

      </div>

    </section>
  );
}