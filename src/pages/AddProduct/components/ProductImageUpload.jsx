import React from "react";
import "./ProductImageUpload.css";

function ProductImageUpload({
    image,
    imagePreview,
    handleImageChange,
    removeImage
}) {

    return (

        <div className="form-section">

            <h2>
                Product Image
            </h2>

            <p className="image-help">
                Allowed: PNG, JPG, JPEG, WEBP · Maximum 5 MB
            </p>

            <div className="image-upload-area">

                {!imagePreview && (

                    <label
                        htmlFor="product-image"
                        className="upload-box"
                    >

                        <div className="upload-icon">
                            +
                        </div>

                        <div>
                            Click to upload image
                        </div>

                        <small>
                            PNG, JPG, JPEG or WEBP
                        </small>

                    </label>

                )}

                {imagePreview && (

                    <div className="image-preview">

                        <img
                            src={imagePreview}
                            alt="Product preview"
                        />

                        <div className="image-info">

                            <strong>
                                {image?.name}
                            </strong>

                            <span>
                                {(
                                    image?.size /
                                    1024 /
                                    1024
                                ).toFixed(2)}
                                {" MB"}
                            </span>

                        </div>

                        <button
                            type="button"
                            onClick={removeImage}
                            className="remove-image"
                        >
                            Remove
                        </button>

                    </div>

                )}

            </div>

            <input
                id="product-image"
                type="file"
                accept=".png,.jpg,.jpeg,.webp,image/png,image/jpeg,image/webp"
                onChange={handleImageChange}
                style={{
                    display: "none"
                }}
            />

        </div>
    );
}

export default ProductImageUpload;