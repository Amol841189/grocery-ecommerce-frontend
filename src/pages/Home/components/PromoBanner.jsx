import "./css/PromoBanner.css";

export default function PromoBanner() {
  return (
    <section className="promo-banner">

      <div className="promo-content">

        <span className="promo-badge">
          FAST DELIVERY
        </span>

        <h1>
          Fast groceries,
          <br />
          delivered to your door.
        </h1>

        <p>
          Get your everyday essentials at great prices,
          delivered quickly to your doorstep.
        </p>

        <button type="button" className="promo-button">
          Shop Now
          <span>→</span>
        </button>

      </div>


      <div className="promo-visual">

        <div className="promo-circle circle-one"></div>
        <div className="promo-circle circle-two"></div>

  
        <div className="promo-floating-card">
          <strong>Fresh Daily</strong>
          <span>Quality you can trust</span>
        </div>

      </div>

    </section>
  );
}