import React from "react";

import "./ProductCategory.css";

function ProductCategory({
    form,
    categories,
    subCategories,
    brands,
    loadingSubCategories,
    loadingBrands,
    handleChange,
    handleCategoryChange,
    handleAddBrand
}) {

    return (

        <div className="form-section">

            <h2>
                Category
            </h2>

            <div className="form-grid">


                {/* ================= CATEGORY ================= */}

                <div className="form-group">

                    <label>
                        Category *
                    </label>

                    <select
                        name="categoryId"
                        value={form.categoryId}
                        onChange={handleCategoryChange}
                    >

                        <option value="">
                            Select category
                        </option>

                        {categories.map(category => (

                            <option
                                key={category.categoryId}
                                value={category.categoryId}
                            >
                                {category.name}
                            </option>

                        ))}

                    </select>

                </div>


                {/* ================= SUBCATEGORY ================= */}

                <div className="form-group">

                    <label>
                        Subcategory *
                    </label>

                    <select
                        name="subCategoryId"
                        value={form.subCategoryId}
                        onChange={handleChange}
                        disabled={
                            !form.categoryId ||
                            loadingSubCategories
                        }
                    >

                        <option value="">

                            {loadingSubCategories
                                ? "Loading..."
                                : "Select subcategory"
                            }

                        </option>


                        {subCategories.map(
                            subCategory => (

                                <option
                                    key={
                                        subCategory.subCategoryId
                                    }
                                    value={
                                        subCategory.subCategoryId
                                    }
                                >

                                    {subCategory.name}

                                </option>

                            )
                        )}

                    </select>

                </div>




                {/* ================= BRAND ================= */}

                <div className="form-group">

                    <label>
                        Brand
                    </label>

                    <div className="brand-select-row">

                        <select
                            name="brandId"
                            value={form.brandId}
                            onChange={handleChange}
                            disabled={
                                !form.subCategoryId ||
                                loadingBrands
                            }
                        >

                            <option value="">

                                {loadingBrands
                                    ? "Loading..."
                                    : !form.subCategoryId
                                        ? "Select subcategory first"
                                        : brands.length === 0
                                            ? "No brands available"
                                            : "Select brand"
                                }

                            </option>


                            {brands.map(brand => (

                                <option
                                    key={brand.brandId}
                                    value={brand.brandId}
                                >
                                    {brand.name}
                                </option>

                            ))}

                        </select>


                        {/* ADD NEW BRAND */}

                        <button
                            type="button"
                            className="add-brand-btn"
                            onClick={handleAddBrand}
                            disabled={!form.subCategoryId}
                        >
                            + Add Brand
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ProductCategory;