import React from "react";

function ProductPricing({
    form,
    handleChange
}) {

    return (

        <div className="form-section">

            <h2>
                Price & Inventory
            </h2>

            <div className="form-grid">

                {/* PRICE */}

                <div className="form-group">

                    <label>
                        Price *
                    </label>

                    <input
                        type="number"
                        name="price"
                        value={form.price}
                        onChange={handleChange}
                        min="0"
                        step="0.01"
                        placeholder="150.00"
                    />

                </div>

                {/* DISCOUNT */}

                <div className="form-group">

                    <label>
                        Discount Price
                    </label>

                    <input
                        type="number"
                        name="discountPrice"
                        value={form.discountPrice}
                        onChange={handleChange}
                        min="0"
                        step="0.01"
                        placeholder="135.00"
                    />

                </div>

                {/* QUANTITY */}

                <div className="form-group">

                    <label>
                        Quantity *
                    </label>

                    <input
                        type="number"
                        name="quantity"
                        value={form.quantity}
                        onChange={handleChange}
                        min="0"
                        placeholder="20"
                    />

                </div>

            </div>

        </div>
    );
}

export default ProductPricing;