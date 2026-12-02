import React, { useEffect, useState } from "react";
import { API_BASE_URL } from "../../../config/api";
import { getBrands, assignBrandToSubCategory } from "../../../services/brandService";
import "./AddBrandModal.css";

function AddBrandModal({
    isOpen,
    subCategoryId,
    subCategoryName,
    onClose,
    onBrandCreated,
}) {
    const [brands, setBrands] = useState([]);
    const [brandId, setBrandId] = useState("");

    const [loading, setLoading] = useState(false);
    const [loadingBrands, setLoadingBrands] = useState(false);
    const [error, setError] = useState("");

    // =====================================================
    // LOAD EXISTING BRANDS
    // =====================================================

    useEffect(() => {
        if (isOpen) {
            loadBrands();
        }
    }, [isOpen]);

    async function loadBrands() {
        try {
            setLoadingBrands(true);
            setError("");

            const data = await getBrands();

            setBrands(data || []);
        } catch (error) {
            console.error("Failed to load brands:", error);

            setError(
                error.message || "Unable to load brands."
            );
        } finally {
            setLoadingBrands(false);
        }
    }

    // =====================================================
    // CLOSE MODAL
    // =====================================================

    function handleClose() {
        if (loading) {
            return;
        }

        setBrandId("");
        setError("");

        onClose();
    }

    // =====================================================
    // ASSIGN EXISTING BRAND
    // =====================================================

    async function handleSubmit(event) {
        event.preventDefault();

        setError("");

        // -----------------------------------------------
        // VALIDATION
        // -----------------------------------------------

        if (!brandId) {
            setError("Please select a brand.");
            return;
        }

        if (!subCategoryId) {
            setError("Please select a subcategory first.");
            return;
        }

        try {
            setLoading(true);

            // =================================================
            // ASSIGN EXISTING BRAND TO SUBCATEGORY
            // =================================================

            console.log(
                `Assigning brand ${brandId} to subcategory ${subCategoryId}`
            );

            await assignBrandToSubCategory(
                brandId,
                subCategoryId
            );

            // =================================================
            // GET SELECTED BRAND
            // =================================================

            const selectedBrand = brands.find(
                (brand) => brand.brandId === brandId
            );

            // =================================================
            // SUCCESS
            // =================================================

            const assignedBrand = {
                brandId: selectedBrand?.brandId || brandId,
                name: selectedBrand?.name || "",
            };

            // Send selected brand back to parent
            if (onBrandCreated) {
                onBrandCreated(assignedBrand);
            }

            // Reset
            setBrandId("");
            setError("");

            onClose();

        } catch (error) {
            console.error(
                "Assign brand error:",
                error
            );

            setError(
                error.message ||
                "Unable to assign brand to subcategory."
            );

        } finally {
            setLoading(false);
        }
    }

    // =====================================================
    // DON'T RENDER
    // =====================================================

    if (!isOpen) {
        return null;
    }

    // =====================================================
    // UI
    // =====================================================

    return (
        <div
            className="add-brand-modal-overlay"
            onMouseDown={handleClose}
        >
            <div
                className="add-brand-modal"
                onMouseDown={(event) =>
                    event.stopPropagation()
                }
            >

                {/* =========================================
                    HEADER
                ========================================= */}

                <div className="add-brand-modal-header">

                    <div>
                        <h2>
                            Assign Brand
                        </h2>

                        <p>
                            Select an existing brand for this subcategory
                        </p>
                    </div>

                    <button
                        type="button"
                        className="add-brand-close-btn"
                        onClick={handleClose}
                        disabled={loading}
                    >
                        ×
                    </button>

                </div>

                {/* =========================================
                    ERROR
                ========================================= */}

                {error && (
                    <div className="add-brand-error">
                        {error}
                    </div>
                )}

                {/* =========================================
                    FORM
                ========================================= */}

                <form onSubmit={handleSubmit}>

                    {/* =====================================
                        BRAND DROPDOWN
                    ===================================== */}

                    <div className="add-brand-form-group">

                        <label>
                            Select Brand *
                        </label>

                        <select
                            value={brandId}
                            onChange={(event) =>
                                setBrandId(event.target.value)
                            }
                            disabled={
                                loading ||
                                loadingBrands
                            }
                        >
                            <option value="">
                                {loadingBrands
                                    ? "Loading brands..."
                                    : "Select brand"
                                }
                            </option>

                            {brands.map((brand) => (
                                <option
                                    key={brand.brandId}
                                    value={brand.brandId}
                                >
                                    {brand.name}
                                </option>
                            ))}
                        </select>

                    </div>

                    {/* =====================================
                        SUBCATEGORY
                    ===================================== */}

                    <div className="add-brand-subcategory">

                        <span>
                            Subcategory
                        </span>

                        <strong>
                            {subCategoryName}
                        </strong>

                    </div>

                    {/* =====================================
                        ACTIONS
                    ===================================== */}

                    <div className="add-brand-actions">

                        <button
                            type="button"
                            className="add-brand-cancel-btn"
                            onClick={handleClose}
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="add-brand-save-btn"
                            disabled={
                                loading ||
                                loadingBrands ||
                                !brandId
                            }
                        >
                            {loading
                                ? "Assigning..."
                                : "Assign Brand"
                            }
                        </button>

                    </div>

                </form>

            </div>
        </div>
    );
}

export default AddBrandModal;
