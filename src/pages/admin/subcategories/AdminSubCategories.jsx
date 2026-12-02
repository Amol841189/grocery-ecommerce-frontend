import { useEffect, useState } from "react";

import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Layers3,
  FolderTree,
  RefreshCw,
  X,
} from "lucide-react";

import api from "../../../services/api";
import "./AdminSubCategories.css";

export default function AdminSubCategories() {
  const [subCategories, setSubCategories] = useState([]);
  const [categories, setCategories] = useState([]);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");

  const [showForm, setShowForm] = useState(false);
  const [editingSubCategory, setEditingSubCategory] = useState(null);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");

  // =====================================================
  // LOAD DATA
  // =====================================================

  useEffect(() => {
    loadData();
    // Initial load only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function loadData() {
    setLoading(true);
    setError("");

    try {
      await Promise.all([
        loadCategories(),
        loadSubCategories(),
      ]);
    } catch (error) {
      console.error(
        "Failed to load subcategory data:",
        error.response?.data || error
      );

      setError(
        error.response?.data?.message ||
        "Unable to load subcategories."
      );
    } finally {
      setLoading(false);
    }
  }

  // =====================================================
  // LOAD CATEGORIES
  // =====================================================

  async function loadCategories() {
    const response = await api.get("/categories");
    setCategories(response.data || []);
  }

  // =====================================================
  // LOAD SUBCATEGORIES
  // =====================================================

  async function loadSubCategories() {
    const response = await api.get("/subcategories");

    console.log("Subcategories API Response:", response.data);

    setSubCategories(response.data || []);
  }

  // =====================================================
  // SEARCH + FILTER
  // =====================================================

  const filteredSubCategories = subCategories.filter((subCategory) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      subCategory.name?.toLowerCase().includes(searchText) ||
      subCategory.subCategoryId?.toLowerCase().includes(searchText);

    const matchesCategory =
      !categoryFilter ||
      !subCategory.categoryId ||
      subCategory.categoryId === categoryFilter;

    return matchesSearch && matchesCategory;
  });

  // =====================================================
  // OPEN ADD FORM
  // =====================================================

  function handleAddSubCategory() {
    setEditingSubCategory(null);
    setName("");
    setDescription("");
    setCategoryId("");
    setError("");
    setShowForm(true);
  }

  // =====================================================
  // OPEN EDIT FORM
  // =====================================================

  function handleEdit(subCategory) {
    setEditingSubCategory(subCategory);
    setName(subCategory.name || "");
    setDescription(subCategory.description || "");
    setCategoryId(subCategory.categoryId || "");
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

    setEditingSubCategory(null);
    setName("");
    setDescription("");
    setCategoryId("");
    setShowForm(false);
  }

  // =====================================================
  // CREATE / UPDATE
  // =====================================================

  async function handleSave(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedDescription = description.trim();

    if (!trimmedName) {
      alert("Please enter subcategory name.");
      return;
    }

    if (!categoryId) {
      alert("Please select a category.");
      return;
    }

    setSaving(true);
    setError("");

    try {
      const payload = {
        name: trimmedName,
        description: trimmedDescription,
        categoryId,
      };

      let response;

      if (editingSubCategory) {
        response = await api.put(
          `/subcategories/${editingSubCategory.subCategoryId}`,
          payload
        );
      } else {
        response = await api.post("/subcategories", payload);
      }

      console.log(
        editingSubCategory
          ? "Updated Subcategory:"
          : "Created Subcategory:",
        response.data
      );

      await loadSubCategories();

      setEditingSubCategory(null);
      setName("");
      setDescription("");
      setCategoryId("");
      setShowForm(false);

      alert(
        editingSubCategory
          ? "Subcategory updated successfully."
          : "Subcategory created successfully."
      );
    } catch (error) {
      console.error(
        "Failed to save subcategory:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Unable to save subcategory."
      );
    } finally {
      setSaving(false);
    }
  }

  // =====================================================
  // DELETE
  // =====================================================

  async function handleDelete(subCategory) {
    const confirmed = window.confirm(
      `Delete "${subCategory.name}"?`
    );

    if (!confirmed) {
      return;
    }

    try {
      await api.delete(
        `/subcategories/${subCategory.subCategoryId}`
      );

      setSubCategories((previous) =>
        previous.filter(
          (item) =>
            item.subCategoryId !== subCategory.subCategoryId
        )
      );

      alert("Subcategory deleted successfully.");
    } catch (error) {
      console.error(
        "Failed to delete subcategory:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.message ||
        error.response?.data?.error ||
        "Unable to delete subcategory."
      );
    }
  }

  // =====================================================
  // REFRESH
  // =====================================================

  async function handleRefresh() {
    await loadData();
  }

// =====================================================
// LOADING
// =====================================================

if (loading) {
  return (
    <div className="admin-subcategory-loading">
      <RefreshCw size={18} className="loading-icon" />

      <span>Loading subcategories...</span>
    </div>
  );
}

// =====================================================
// RENDER
// =====================================================

return (
  <div className="admin-subcategory-page">

    {/* =================================================
          HEADER
      ================================================= */}

    <div className="admin-subcategory-header">
      <div>
        <span className="admin-page-label">
          CATALOG MANAGEMENT
        </span>

        <h1>Subcategories</h1>

        <p>
          Manage product subcategories under each category.
        </p>
      </div>

      <div className="subcategory-header-actions">

        <button
          type="button"
          className="subcategory-refresh-button"
          onClick={handleRefresh}
          title="Refresh"
        >
          <RefreshCw size={16} />
        </button>

        <button
          type="button"
          className="add-subcategory-button"
          onClick={handleAddSubCategory}
        >
          <Plus size={16} />

          <span>Add Subcategory</span>
        </button>

      </div>
    </div>

    {/* =================================================
          ERROR
      ================================================= */}

    {error && (
      <div className="subcategory-error">
        <span>{error}</span>

        <button type="button" onClick={loadData}>
          Try Again
        </button>
      </div>
    )}

    {/* =================================================
          FORM
      ================================================= */}

    {showForm && (
      <section className="subcategory-form-card">

        <div className="subcategory-form-header">

          <div>
            <h2>
              {editingSubCategory
                ? "Edit Subcategory"
                : "Add New Subcategory"}
            </h2>

            <p>
              {editingSubCategory
                ? "Update subcategory information."
                : "Create a new product subcategory."}
            </p>
          </div>

          <button
            type="button"
            className="subcategory-form-close"
            onClick={handleCloseForm}
            disabled={saving}
            title="Close"
          >
            <X size={17} />
          </button>

        </div>

        <form
          className="subcategory-form"
          onSubmit={handleSave}
        >

          {/* =================================================
                CATEGORY
            ================================================= */}

          <div className="subcategory-form-field">

            <label>Category</label>

            <select
              value={categoryId}
              onChange={(event) =>
                setCategoryId(event.target.value)
              }
              disabled={saving}
            >

              <option value="">
                Select category
              </option>

              {categories.map((category) => (
                <option
                  key={category.categoryId}
                  value={category.categoryId}
                >
                  {category.name}
                </option>
              ))}

            </select>

          </div>

          {/* =================================================
                NAME
            ================================================= */}

          <div className="subcategory-form-field">

            <label>Subcategory Name</label>

            <input
              type="text"
              value={name}
              onChange={(event) =>
                setName(event.target.value)
              }
              placeholder="e.g. Detergent Powders & Bars"
              autoFocus
              disabled={saving}
            />

          </div>

          {/* =================================================
                DESCRIPTION
            ================================================= */}

          <div className="subcategory-form-field">

            <label>Description</label>

            <textarea
              value={description}
              onChange={(event) =>
                setDescription(event.target.value)
              }
              placeholder="Enter subcategory description"
              rows={3}
              disabled={saving}
            />

          </div>

          {/* =================================================
                ACTIONS
            ================================================= */}

          <div className="subcategory-form-actions">

            <button
              type="submit"
              className="subcategory-save-button"
              disabled={saving || !categoryId}
            >

              {saving ? (
                <>
                  <RefreshCw
                    size={15}
                    className="loading-icon"
                  />

                  Saving...
                </>
              ) : (
                <>
                  <Plus size={15} />

                  {editingSubCategory
                    ? "Update Subcategory"
                    : "Create Subcategory"}
                </>
              )}

            </button>

            <button
              type="button"
              className="subcategory-cancel-button"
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

    <div className="subcategory-summary">

      <div className="subcategory-summary-card">

        <div className="subcategory-summary-icon">
          <Layers3 size={19} />
        </div>

        <div>
          <span>Total Subcategories</span>

          <strong>{subCategories.length}</strong>
        </div>

      </div>

      <div className="subcategory-summary-card">

        <div className="subcategory-summary-icon">
          <FolderTree size={19} />
        </div>

        <div>
          <span>Categories</span>

          <strong>{categories.length}</strong>
        </div>

      </div>

    </div>

    {/* =================================================
          TABLE
      ================================================= */}

    <section className="subcategory-table-card">

      <div className="subcategory-table-header">

        <div>
          <h2>All Subcategories</h2>

          <span>
            {filteredSubCategories.length} subcategories
          </span>
        </div>

        <div className="subcategory-toolbar">

          {/* SEARCH */}

          <div className="subcategory-search">

            <Search size={16} />

            <input
              type="text"
              placeholder="Search subcategories..."
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
            />

          </div>

          {/* CATEGORY FILTER */}

          <select
            className="subcategory-filter"
            value={categoryFilter}
            onChange={(event) =>
              setCategoryFilter(event.target.value)
            }
          >

            <option value="">
              All Categories
            </option>

            {categories.map((category) => (
              <option
                key={category.categoryId}
                value={category.categoryId}
              >
                {category.name}
              </option>
            ))}

          </select>

        </div>

      </div>

      <div className="subcategory-table-wrapper">

        <table className="subcategory-table">

          <thead>
            <tr>
              <th>Subcategory</th>
              <th>Subcategory ID</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>

            {filteredSubCategories.length > 0 ? (

              filteredSubCategories.map((subCategory) => (

                <tr key={subCategory.subCategoryId}>

                  <td>

                    <div className="subcategory-name">

                      <div className="subcategory-icon">
                        <Layers3 size={16} />
                      </div>

                      <strong>
                        {subCategory.name}
                      </strong>

                    </div>

                  </td>

                  <td>

                    <span className="subcategory-id">
                      {subCategory.subCategoryId}
                    </span>

                  </td>

                  <td>

                    <div className="subcategory-actions">

                      <button
                        type="button"
                        className="subcategory-edit-button"
                        onClick={() =>
                          handleEdit(subCategory)
                        }
                        title="Edit"
                      >
                        <Pencil size={15} />
                      </button>

                      <button
                        type="button"
                        className="subcategory-delete-button"
                        onClick={() =>
                          handleDelete(subCategory)
                        }
                        title="Delete"
                      >
                        <Trash2 size={15} />
                      </button>

                    </div>

                  </td>

                </tr>

              ))

            ) : (

              <tr>

                <td
                  colSpan="3"
                  className="subcategory-empty"
                >

                  <Layers3 size={30} />

                  <h3>
                    No subcategories found
                  </h3>

                  <p>
                    Try another search or create a new
                    subcategory.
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
