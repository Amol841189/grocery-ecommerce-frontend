import { useEffect, useState } from "react";
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  Tag,
} from "lucide-react";

import {
  getBrands,
  createBrand,
} from "../../../services/brandService";

import "./AdminBrands.css";

export default function AdminBrands() {
  const [brands, setBrands] = useState([]);
  const [search, setSearch] = useState("");

  const [showForm, setShowForm] = useState(false);

  const [brandName, setBrandName] = useState("");
  const [editingBrand, setEditingBrand] = useState(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // =====================================================
  // LOAD BRANDS
  // =====================================================

  useEffect(() => {
    loadBrands();
  }, []);

  async function loadBrands() {
    try {
      setLoading(true);

      const data = await getBrands();

      console.log("Brands from backend:", data);

      setBrands(data || []);
    } catch (error) {
      console.error("Failed to load brands:", error);

      setBrands([]);

      alert("Unable to load brands.");
    } finally {
      setLoading(false);
    }
  }

  // =====================================================
  // SEARCH
  // =====================================================

  const filteredBrands = brands.filter((brand) =>
    brand.name
      ?.toLowerCase()
      .includes(search.toLowerCase())
  );

  // =====================================================
  // OPEN ADD
  // =====================================================

  function handleAddBrand() {
    setEditingBrand(null);
    setBrandName("");
    setShowForm(true);
  }

  // =====================================================
  // OPEN EDIT
  // =====================================================

  function handleEditBrand(brand) {
    setEditingBrand(brand);

    setBrandName(
      brand.name || ""
    );

    setShowForm(true);
  }

  // =====================================================
  // SAVE BRAND
  // =====================================================

  async function handleSaveBrand(event) {
    event.preventDefault();

    if (!brandName.trim()) {
      alert("Please enter brand name.");
      return;
    }

    // ===================================================
    // EDIT
    // ===================================================

    if (editingBrand) {
      alert(
        "Brand update API is not available yet."
      );

      return;
    }

    try {
      setSaving(true);

      // =================================================
      // CREATE BRAND
      // =================================================

      const savedBrand = await createBrand({
        name: brandName.trim(),
      });

      console.log(
        "Brand created:",
        savedBrand
      );

      // =================================================
      // ADD RESPONSE TO TABLE
      // =================================================

      setBrands((previous) => [
        ...previous,
        savedBrand,
      ]);

      // =================================================
      // RESET FORM
      // =================================================

      setBrandName("");
      setEditingBrand(null);
      setShowForm(false);

    } catch (error) {
      console.error(
        "Failed to create brand:",
        error
      );

      alert(
        "Unable to create brand. Please try again."
      );
    } finally {
      setSaving(false);
    }
  }

  // =====================================================
  // DELETE
  // =====================================================

  async function handleDeleteBrand(brand) {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${brand.name}"?`
    );

    if (!confirmed) {
      return;
    }

    // Backend doesn't currently have DELETE endpoint
    alert(
      "Brand delete API is not available yet."
    );
  }

  // =====================================================
  // CLOSE FORM
  // =====================================================

  function handleCancelForm() {
    setShowForm(false);
    setEditingBrand(null);
    setBrandName("");
  }

  return (
    <div className="admin-brands">

      {/* =================================================
          HEADER
      ================================================= */}

      <div className="admin-brands-header">

        <div>
          <h1>
            Brands
          </h1>

          <p>
            Manage product brands in your store.
          </p>
        </div>

        <button
          type="button"
          className="admin-brand-add-button"
          onClick={handleAddBrand}
        >
          <Plus size={17} />

          <span>
            Add Brand
          </span>
        </button>

      </div>


      {/* =================================================
          STATS
      ================================================= */}

      <div className="admin-brand-stats">

        <div className="admin-brand-stat-card">

          <div className="admin-brand-stat-icon">
            <Tag size={19} />
          </div>

          <div>
            <span>
              Total Brands
            </span>

            <strong>
              {brands.length}
            </strong>
          </div>

        </div>

      </div>


      {/* =================================================
          SEARCH
      ================================================= */}

      <div className="admin-brand-toolbar">

        <div className="admin-brand-search">

          <Search size={16} />

          <input
            type="text"
            placeholder="Search brands..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

        </div>

      </div>


      {/* =================================================
          FORM
      ================================================= */}

      {showForm && (

        <div className="admin-brand-form-card">

          <div className="admin-brand-form-header">

            <div>

              <h2>
                {editingBrand
                  ? "Edit Brand"
                  : "Add New Brand"}
              </h2>

              <p>
                {editingBrand
                  ? "Update brand information."
                  : "Create a new product brand."}
              </p>

            </div>

          </div>


          <form onSubmit={handleSaveBrand}>

            <div className="admin-brand-field">

              <label>
                Brand Name
              </label>

              <input
                type="text"
                value={brandName}
                onChange={(event) =>
                  setBrandName(event.target.value)
                }
                placeholder="Enter brand name"
                autoFocus
                disabled={saving}
              />

            </div>


            <div className="admin-brand-form-actions">

              <button
                type="submit"
                className="admin-brand-save-button"
                disabled={saving}
              >
                {saving
                  ? "Saving..."
                  : editingBrand
                    ? "Update Brand"
                    : "Save Brand"}
              </button>


              <button
                type="button"
                className="admin-brand-cancel-button"
                onClick={handleCancelForm}
                disabled={saving}
              >
                Cancel
              </button>

            </div>

          </form>

        </div>

      )}


      {/* =================================================
          TABLE
      ================================================= */}

      <div className="admin-brands-card">

        <div className="admin-brands-table-wrapper">

          <table className="admin-brands-table">

            <thead>

              <tr>

                <th>
                  Brand
                </th>

                <th>
                  Brand ID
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

              {/* =================================================
                  LOADING
              ================================================= */}

              {loading ? (

                <tr>

                  <td
                    colSpan="4"
                    className="admin-brand-empty"
                  >
                    Loading brands...
                  </td>

                </tr>

              ) : filteredBrands.length > 0 ? (

                filteredBrands.map((brand) => (

                  <tr
                    key={brand.brandId}
                  >

                    {/* BRAND */}

                    <td>

                      <div className="admin-brand-name">

                        <div className="admin-brand-icon">

                          <Tag size={16} />

                        </div>

                        <strong>
                          {brand.name}
                        </strong>

                      </div>

                    </td>


                    {/* ID */}

                    <td>

                      <span className="admin-brand-id">
                        {brand.brandId}
                      </span>

                    </td>


                    {/* STATUS */}

                    <td>

                      <span className="admin-brand-status">

                        {brand.status || "ACTIVE"}

                      </span>

                    </td>


                    {/* ACTIONS */}

                    <td>

                      <div className="admin-brand-actions">

                        <button
                          type="button"
                          className="admin-brand-edit"
                          onClick={() =>
                            handleEditBrand(brand)
                          }
                          title="Edit"
                        >

                          <Pencil size={15} />

                        </button>


                        <button
                          type="button"
                          className="admin-brand-delete"
                          onClick={() =>
                            handleDeleteBrand(brand)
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
                    colSpan="4"
                    className="admin-brand-empty"
                  >
                    {search
                      ? "No brands found."
                      : "No brands available."}
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}