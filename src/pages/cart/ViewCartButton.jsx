import "./ViewCartButton.css";

export default function ViewCartButton({
    onClick,
    itemCount = 0
}) {

    if (itemCount === 0) {
        return null;
    }

    return (

        <button
            className="view-cart-button"
            onClick={onClick}
        >

            <div className="cart-button-left">

                <span className="cart-icon">
                    🛒
                </span>

                <div>

                    <strong>
                        {itemCount}{" "}
                        {itemCount === 1
                            ? "item"
                            : "items"}
                    </strong>

                    <small>
                        View your cart
                    </small>

                </div>

            </div>


            <span className="cart-arrow">
                →
            </span>

        </button>
    );
}