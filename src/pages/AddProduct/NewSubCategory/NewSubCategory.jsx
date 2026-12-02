import React, { useEffect, useState } from "react";
import { API_BASE_URL } from "../../../config/api";

import SubCategoryForm from "./components/SubCategoryForm";

import "./NewSubCategory.css";

const API_URL = `${API_BASE_URL}/api/v1`;

function NewSubCategory() {

    const [categories, setCategories] = useState([]);

    const [form, setForm] = useState({
        name: "",
        description: "",
        categoryId: ""
    });

    const [loading, setLoading] = useState(false);
    const [loadingCategories, setLoadingCategories] = useState(true);

    const [message, setMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    // =====================================================
    // LOAD CATEGORIES
    // =====================================================

    useEffect(() => {
        loadCategories();
    }, []);

    async function loadCategories() {

        try {

            setLoadingCategories(true);

            const response = await fetch(
                `${API_URL}/categories`
            );

            if (!response.ok) {

                throw new Error(
                    `Failed to load categories: ${response.status}`
                );
            }

            const data = await response.json();

            console.log(
                "Categories:",
                data
            );

            setCategories(
                Array.isArray(data)
                    ? data
                    : []
            );

        } catch (error) {

            console.error(
                "Category error:",
                error
            );

            setErrorMessage(
                "Unable to load categories"
            );

        } finally {

            setLoadingCategories(false);
        }
    }

    // =====================================================
    // INPUT CHANGE
    // =====================================================

    function handleChange(event) {

        const {
            name,
            value
        } = event.target;

        setForm(prev => ({
            ...prev,
            [name]: value
        }));

        setErrorMessage("");
        setMessage("");
    }

    // =====================================================
    // SUBMIT
    // =====================================================

    async function handleSubmit(event) {

        event.preventDefault();

        setMessage("");
        setErrorMessage("");

        // =================================================
        // VALIDATION
        // =================================================

        if (!form.name.trim()) {

            setErrorMessage(
                "Subcategory name is required"
            );

            return;
        }

        if (!form.categoryId) {

            setErrorMessage(
                "Please select a category"
            );

            return;
        }

        try {

            setLoading(true);

            // =================================================
            // REQUEST BODY
            // =================================================

            const requestBody = {
                name: form.name.trim(),
                description: form.description.trim(),
                categoryId: form.categoryId
            };

            console.log(
                "Creating subcategory:",
                requestBody
            );

            // =================================================
            // API
            // =================================================

            const response = await fetch(
                `${API_URL}/subcategories`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(
                        requestBody
                    )
                }
            );

            const data =
                await response.json();

            console.log(
                "Response:",
                data
            );

            if (!response.ok) {

                throw new Error(
                    data.message ||
                    `Failed to create subcategory: ${response.status}`
                );
            }

            // =================================================
            // SUCCESS
            // =================================================

            setMessage(
                "Subcategory created successfully"
            );

            // =================================================
            // RESET
            // =================================================

            setForm({
                name: "",
                description: "",
                categoryId: ""
            });

        } catch (error) {

            console.error(
                "Subcategory creation error:",
                error
            );

            setErrorMessage(
                error.message ||
                "Unable to create subcategory"
            );

        } finally {

            setLoading(false);
        }
    }

    return (

        <div className="new-subcategory-page">

            <div className="new-subcategory-container">

                {/* HEADER */}

                <div className="page-header">

                    <h1>
                        Add Subcategory
                    </h1>

                    <p>
                        Create a new grocery subcategory
                    </p>

                </div>

                {/* SUCCESS */}

                {message && (

                    <div className="success-message">
                        {message}
                    </div>

                )}

                {/* ERROR */}

                {errorMessage && (

                    <div className="error-message">
                        {errorMessage}
                    </div>

                )}

                {/* FORM */}

                <SubCategoryForm
                    form={form}
                    categories={categories}
                    loading={loading}
                    loadingCategories={loadingCategories}
                    handleChange={handleChange}
                    handleSubmit={handleSubmit}
                />

            </div>

        </div>
    );
}

export default NewSubCategory;