import React from "react";

function ProductFormActions({
    loading
}) {

    return (

        <div className="form-actions">

            <button
                type="submit"
                disabled={loading}
                className="submit-button"
            >

                {loading
                    ? "Creating Product..."
                    : "Create Product"
                }

            </button>

        </div>
    );
}

export default ProductFormActions;