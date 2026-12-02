import { useEffect, useState } from "react";

import {
  Search,
  Plus,
  Pencil,
  Trash2,
  FolderTree,
  RefreshCw,
  X,
} from "lucide-react";

import api from "../../../services/api";
import "./AdminCategories.css";

export default function AdminCategories() {
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(true);

  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [categoryName, setCategoryName] = useState("");

  const [categoryDescription, setCategoryDescription] =
    useState("");


  // =====================================================
  // LOAD CATEGORIES
  // =====================================================

  useEffect(() => {
    loadCategories();
  }, []);


 async function loadCategories() {
    setLoading(true);
    setError("");

    try {
        const response = await api.get("/categories");

        console.log("Categories API Response:", response.data);

        setCategories(response.data || []);

    } catch (error) {
        console.error(
            "Failed to load categories:",
            error.response?.data || error
        );

        setCategories([]);

        setError("Unable to load categories. Please try again.");

    } finally {
        setLoading(false);
    }
}


  // =====================================================
  // SEARCH
  // =====================================================

  const filteredCategories = categories.filter(
    (category) => {
      const searchText = search.toLowerCase();

      return (
        category.name
          ?.toLowerCase()
          .includes(searchText) ||

        category.categoryId
          ?.toLowerCase()
          .includes(searchText) ||

        category.description
          ?.toLowerCase()
          .includes(searchText)
      );
    }
  );


  // =====================================================
  // OPEN ADD CATEGORY FORM
  // =====================================================

  function handleAddCategory() {
    setCategoryName("");
    setCategoryDescription("");
    setError("");
    setShowForm(true);
  }


  // =====================================================
  // CLOSE FORM
  // =====================================================

  function handleCloseForm() {
    if (saving) {
      return;
    }

    setCategoryName("");
    setCategoryDescription("");
    setShowForm(false);
  }


  // =====================================================
  // CREATE CATEGORY
  // =====================================================

  async function handleSaveCategory(event) {
    event.preventDefault();

    const trimmedName = categoryName.trim();

    const trimmedDescription =
      categoryDescription.trim();

    if (!trimmedName) {
      alert("Please enter category name.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/v1/categories`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",

            "ngrok-skip-browser-warning": "true",
          },

          body: JSON.stringify({
            name: trimmedName,
            description: trimmedDescription,
          }),
        }
      );

      if (!response.ok) {
        let message =
          "Failed to create category.";

        try {
          const errorData =
            await response.json();

          message =
            errorData.message ||
            errorData.error ||
            message;

        } catch {
          // Response may not contain JSON
        }

        throw new Error(message);
      }


      // =================================================
      // CREATED CATEGORY
      // =================================================

      const savedCategory =
        await response.json();

      console.log(
        "Created Category:",
        savedCategory
      );


      // =================================================
      // RESET FORM
      // =================================================

      setCategoryName("");

      setCategoryDescription("");

      setShowForm(false);


      // =================================================
      // RELOAD FROM DATABASE
      // =================================================

      await loadCategories();


      alert(
        "Category created successfully."
      );

    } catch (error) {
      console.error(
        "Failed to create category:",
        error
      );

      alert(
        error.message ||
        "Unable to create category."
      );

    } finally {
      setSaving(false);
    }
  }


  // =====================================================
  // DELETE
  // =====================================================

  function handleDelete(category) {
    const confirmed =
      window.confirm(
        `Delete "${category.name}"?`
      );

    if (!confirmed) {
      return;
    }

    /*
     * Backend currently does not have:
     *
     * DELETE /api/v1/categories/{categoryId}
     *
     * Add that endpoint later.
     */

    console.log(
      "Delete category:",
      category
    );

    alert(
      "Delete API is not implemented yet."
    );
  }


  // =====================================================
  // EDIT
  // =====================================================

  function handleEdit(category) {
    /*
     * Backend currently has:
     *
     * POST /api/v1/categories
     * GET  /api/v1/categories
     *
     * Backend does not currently have:
     *
     * PUT /api/v1/categories/{categoryId}
     *
     * Add PUT endpoint later.
     */

    console.log(
      "Edit category:",
      category
    );

    alert(
      "Edit API is not implemented yet."
    );
  }


  // =====================================================
  // REFRESH
  // =====================================================

  function handleRefresh() {
    loadCategories();
  }


  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="admin-category-loading">

        <RefreshCw
          size={18}
          className="loading-icon"
        />

        <span>
          Loading categories...
        </span>

      </div>
    );
  }


  // =====================================================
  // RENDER
  // =====================================================

  return (
    <div className="admin-category-page">


      {/* =================================================
          HEADER
      ================================================= */}

      <div className="admin-category-header">

        <div>

          <span className="admin-page-label">
            CATALOG MANAGEMENT
          </span>

          <h1>
            Categories
          </h1>

          <p>
            Manage product categories and their organization.
          </p>

        </div>


        <div className="category-header-actions">

          {/* REFRESH */}

          <button
            type="button"
            className="category-refresh-button"
            onClick={handleRefresh}
            title="Refresh categories"
          >

            <RefreshCw size={16} />

          </button>


          {/* ADD */}

          <button
            type="button"
            className="add-category-button"
            onClick={handleAddCategory}
          >

            <Plus size={16} />

            <span>
              Add Category
            </span>

          </button>

        </div>

      </div>


      {/* =================================================
          ERROR
      ================================================= */}

      {error && (
        <div className="category-error">

          <span>
            {error}
          </span>

          <button
            type="button"
            onClick={loadCategories}
          >
            Try Again
          </button>

        </div>
      )}


      {/* =================================================
          ADD CATEGORY FORM
      ================================================= */}

      {showForm && (

        <section className="category-form-card">

          {/* FORM HEADER */}

          <div className="category-form-header">

            <div>

              <h2>
                Add New Category
              </h2>

              <p>
                Create a category for your product catalog.
              </p>

            </div>


            <button
              type="button"
              className="category-form-close"
              onClick={handleCloseForm}
              disabled={saving}
              title="Close"
            >

              <X size={17} />

            </button>

          </div>


          {/* FORM */}

          <form
            className="category-form"
            onSubmit={handleSaveCategory}
          >


            {/* CATEGORY NAME */}

            <div className="category-form-field">

              <label>
                Category Name
              </label>

              <input
                type="text"
                value={categoryName}
                onChange={(event) =>
                  setCategoryName(
                    event.target.value
                  )
                }
                placeholder="e.g. Dairy & Bakery"
                autoFocus
                disabled={saving}
              />

            </div>


            {/* DESCRIPTION */}

            <div className="category-form-field">

              <label>
                Description
              </label>

              <textarea
                value={categoryDescription}
                onChange={(event) =>
                  setCategoryDescription(
                    event.target.value
                  )
                }
                placeholder="Enter category description"
                rows={3}
                disabled={saving}
              />

            </div>


            {/* FORM ACTIONS */}

            <div className="category-form-actions">

              {/* SAVE */}

              <button
                type="submit"
                className="category-save-button"
                disabled={saving}
              >

                {saving ? (
                  <>
                    <RefreshCw
                      size={15}
                      className="loading-icon"
                    />

                    Creating...
                  </>
                ) : (
                  <>
                    <Plus size={15} />

                    Create Category
                  </>
                )}

              </button>


              {/* CANCEL */}

              <button
                type="button"
                className="category-cancel-button"
                onClick={handleCloseForm}
                disabled={saving}
              >

                Cancel

              </button>

            </div>

          </form>

        </section>
      )}


      {/* =================================================
          SUMMARY
      ================================================= */}

      <div className="category-summary">


        {/* TOTAL */}

        <div className="category-summary-card">

          <div className="category-summary-icon">

            <FolderTree size={19} />

          </div>

          <div>

            <span>
              Total Categories
            </span>

            <strong>
              {categories.length}
            </strong>

          </div>

        </div>


        {/* ACTIVE */}

        <div className="category-summary-card">

          <div className="category-summary-icon">

            <FolderTree size={19} />

          </div>

          <div>

            <span>
              Active Categories
            </span>

            <strong>
              {
                categories.filter(
                  (category) =>
                    category.active !== false
                ).length
              }
            </strong>

          </div>

        </div>


        {/* TOTAL PRODUCTS */}

        <div className="category-summary-card">

          <div className="category-summary-icon">

            <FolderTree size={19} />

          </div>

          <div>

            <span>
              Total Products
            </span>

            <strong>
              {
                categories.reduce(
                  (total, category) =>
                    total +
                    (category.productCount ?? 0),
                  0
                )
              }
            </strong>

          </div>

        </div>

      </div>


      {/* =================================================
          CATEGORY TABLE
      ================================================= */}

      <section className="category-table-card">


        {/* TABLE HEADER */}

        <div className="category-table-header">

          <div>

            <h2>
              All Categories
            </h2>

            <span>
              {filteredCategories.length} categories
            </span>

          </div>


          {/* SEARCH */}

          <div className="category-search">

            <Search size={16} />

            <input
              type="text"
              placeholder="Search categories..."
              value={search}
              onChange={(event) =>
                setSearch(
                  event.target.value
                )
              }
            />

          </div>

        </div>


        {/* TABLE */}

        <div className="category-table-wrapper">

          <table className="category-table">

            <thead>

              <tr>

                <th>
                  Category
                </th>

                <th>
                  Description
                </th>

                <th>
                  Subcategories
                </th>

                <th>
                  Products
                </th>

                <th>
                  Status
                </th>

                <th>
                  Actions
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredCategories.length > 0 ? (

                filteredCategories.map(
                  (category) => (

                    <tr
                      key={
                        category.categoryId
                      }
                    >


                      {/* CATEGORY */}

                      <td>

                        <div className="category-product">

                          <div className="category-icon">

                            <FolderTree
                              size={17}
                            />

                          </div>


                          <div>

                            <strong>
                              {category.name}
                            </strong>

                            <span>
                              {category.categoryId}
                            </span>

                          </div>

                        </div>

                      </td>


                      {/* DESCRIPTION */}

                      <td>

                        <span className="category-description">

                          {
                            category.description ||
                            "—"
                          }

                        </span>

                      </td>


                      {/* SUBCATEGORIES */}

                      <td>

                        <span className="category-count">

                          {
                            category.subCategoryCount ??
                            0
                          }

                        </span>

                      </td>


                      {/* PRODUCTS */}

                      <td>

                        <span className="category-count">

                          {
                            category.productCount ??
                            0
                          }

                        </span>

                      </td>


                      {/* STATUS */}

                      <td>

                        <span
                          className={
                            category.active === false
                              ? "category-status inactive"
                              : "category-status active"
                          }
                        >

                          {
                            category.active === false
                              ? "Inactive"
                              : "Active"
                          }

                        </span>

                      </td>


                      {/* ACTIONS */}

                      <td>

                        <div className="category-actions">


                          {/* EDIT */}

                          <button
                            type="button"
                            className="category-edit-button"
                            onClick={() =>
                              handleEdit(
                                category
                              )
                            }
                            title="Edit"
                          >

                            <Pencil
                              size={15}
                            />

                          </button>


                          {/* DELETE */}

                          <button
                            type="button"
                            className="category-delete-button"
                            onClick={() =>
                              handleDelete(
                                category
                              )
                            }
                            title="Delete"
                          >

                            <Trash2
                              size={15}
                            />

                          </button>

                        </div>

                      </td>

                    </tr>

                  )
                )

              ) : (

                <tr>

                  <td
                    colSpan="6"
                    className="category-empty"
                  >

                    <FolderTree
                      size={30}
                    />

                    <h3>
                      No categories found
                    </h3>

                    <p>
                      Try another search or create
                      a new category.
                    </p>

                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}