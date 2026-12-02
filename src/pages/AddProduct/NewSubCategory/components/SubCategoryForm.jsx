import React from "react";

function SubCategoryForm({
    form,
    categories,
    loading,
    loadingCategories,
    handleChange,
    handleSubmit
}) {

    return (

        <form
            className="subcategory-form"
            onSubmit={handleSubmit}
        >

            {/* =================================================
                SUBCATEGORY INFORMATION
            ================================================= */}

            <div className="form-section">

                <h2>
                    Subcategory Information
                </h2>

                <div className="form-grid">

                    {/* NAME */}

                    <div className="form-group">

                        <label>
                            Subcategory Name *
                        </label>

                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="e.g. Crackers"
                            maxLength={100}
                        />

                    </div>

                    {/* CATEGORY */}

                    <div className="form-group">

                        <label>
                            Category *
                        </label>

                        <select
                            name="categoryId"
                            value={form.categoryId}
                            onChange={handleChange}
                            disabled={loadingCategories}
                        >

                            <option value="">

                                {loadingCategories
                                    ? "Loading categories..."
                                    : "Select category"
                                }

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

                    {/* DESCRIPTION */}

                    <div className="form-group full-width">

                        <label>
                            Description
                        </label>

                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            placeholder="Enter subcategory description"
                            rows="4"
                            maxLength={500}
                        />

                        <small>
                            {form.description.length}/500
                        </small>

                    </div>

                </div>

            </div>

            {/* =================================================
                ACTIONS
            ================================================= */}

            <div className="form-actions">

                <button
                    type="submit"
                    disabled={
                        loading ||
                        loadingCategories
                    }
                    className="submit-button"
                >

                    {loading
                        ? "Creating..."
                        : "Create Subcategory"
                    }

                </button>

            </div>

        </form>
    );
}

export default SubCategoryForm;