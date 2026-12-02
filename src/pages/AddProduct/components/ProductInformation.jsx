import React from "react";

function ProductInformation({
    form,
    handleChange
}) {

    return (

        <div className="form-section">

            <h2>
                Product Information
            </h2>

            <div className="form-grid">

                <div className="form-group">

                    <label>
                        Product Name *
                    </label>

                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="e.g. Amul Cheese Slices"
                    />

                </div>

                <div className="form-group">

                    <label>
                        Unit
                    </label>

                    <input
                        type="text"
                        name="unit"
                        value={form.unit}
                        onChange={handleChange}
                        placeholder="e.g. pack, kg, litre"
                    />

                </div>

                <div className="form-group full-width">

                    <label>
                        Description
                    </label>

                    <textarea
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Enter product description"
                        rows="4"
                    />

                </div>

            </div>

        </div>
    );
}

export default ProductInformation;