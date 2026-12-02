import React, { useEffect, useState } from "react";
import { API_BASE_URL } from "../../config/api";

import ProductInformation from "./components/ProductInformation";
import ProductCategory from "./components/ProductCategory";
import ProductPricing from "./components/ProductPricing";
import ProductImageUpload from "./components/ProductImageUpload";
import ProductFormActions from "./components/ProductFormActions";
import AddBrandModal from "./components/AddBrandModal";

import "./NewProduct.css";


// =====================================================
// API CONFIGURATION
// =====================================================

const API_URL = `${API_BASE_URL}/api/v1`;


// =====================================================
// ALLOWED IMAGE TYPES
// =====================================================

const ALLOWED_TYPES = [
    "image/png",
    "image/jpeg",
    "image/webp"
];


function NewProduct() {


    // =====================================================
    // PRODUCT FORM
    // =====================================================

    const [form, setForm] = useState({

        name: "",
        description: "",

        price: "",
        discountPrice: "",

        unit: "",

        categoryId: "",
        subCategoryId: "",
        brandId: "",

        quantity: ""

    });


    // =====================================================
    // CATEGORY DATA
    // =====================================================

    const [categories, setCategories] =
        useState([]);

    const [subCategories, setSubCategories] =
        useState([]);

    const [brands, setBrands] =
        useState([]);


    // =====================================================
    // IMAGE
    // =====================================================

    const [image, setImage] =
        useState(null);

    const [imagePreview, setImagePreview] =
        useState("");


    // =====================================================
    // LOADING STATES
    // =====================================================

    const [loading, setLoading] =
        useState(false);

    const [loadingSubCategories, setLoadingSubCategories] =
        useState(false);

    const [loadingBrands, setLoadingBrands] =
        useState(false);


    // =====================================================
    // MESSAGE
    // =====================================================

    const [message, setMessage] =
        useState("");

    const [errorMessage, setErrorMessage] =
        useState("");


    // =====================================================
    // ADD BRAND MODAL
    // =====================================================

    const [showBrandModal, setShowBrandModal] =
        useState(false);


    // =====================================================
    // INITIAL LOAD
    // Load categories only
    //
    // IMPORTANT:
    // We DO NOT load all brands here.
    //
    // Brands depend on selected subcategory.
    // =====================================================

    useEffect(() => {

        loadCategories();

    }, []);


    // =====================================================
    // LOAD CATEGORIES
    // =====================================================

    async function loadCategories() {

        try {

            setErrorMessage("");

            const response =
                await fetch(
                    `${API_URL}/categories`
                );


            if (!response.ok) {

                throw new Error(
                    `Failed to load categories: ${response.status}`
                );
            }


            const data =
                await response.json();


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
        }
    }


    // =====================================================
    // LOAD SUBCATEGORIES
    //
    // Called when category changes
    // =====================================================

    async function loadSubCategories(
        categoryId
    ) {

        if (!categoryId) {

            setSubCategories([]);

            return;
        }


        try {

            setLoadingSubCategories(true);

            setErrorMessage("");


            const url =
                `${API_URL}/subcategories/category/${encodeURIComponent(
                    categoryId
                )}`;


            console.log(
                "Fetching subcategories:",
                url
            );


            const response =
                await fetch(url);


            if (!response.ok) {

                throw new Error(
                    `Failed to load subcategories: ${response.status}`
                );
            }


            const data =
                await response.json();


            console.log(
                "Subcategories:",
                data
            );


            setSubCategories(
                Array.isArray(data)
                    ? data
                    : []
            );


        } catch (error) {

            console.error(
                "Subcategory error:",
                error
            );


            setSubCategories([]);

            setErrorMessage(
                error.message ||
                "Unable to load subcategories"
            );


        } finally {

            setLoadingSubCategories(false);
        }
    }


    // =====================================================
    // LOAD BRANDS BY SUBCATEGORY
    //
    // IMPORTANT:
    //
    // We DON'T call:
    //
    // GET /brands
    //
    // because that returns every brand.
    //
    // Instead:
    //
    // GET /brands/subcategory/{subCategoryId}
    //
    // This returns only brands assigned to
    // the selected subcategory.
    // =====================================================

    async function loadBrands(
        subCategoryId
    ) {

        if (!subCategoryId) {

            setBrands([]);

            return;
        }


        try {

            setLoadingBrands(true);

            setErrorMessage("");


            const url =
                `${API_URL}/brands/subcategory/${encodeURIComponent(
                    subCategoryId
                )}`;


            console.log(
                "Fetching brands:",
                url
            );


            const response =
                await fetch(url);


            if (!response.ok) {

                throw new Error(
                    `Failed to load brands: ${response.status}`
                );
            }


            const data =
                await response.json();


            console.log(
                "Brands:",
                data
            );


            setBrands(
                Array.isArray(data)
                    ? data
                    : []
            );


        } catch (error) {

            console.error(
                "Brand error:",
                error
            );


            setBrands([]);

            setErrorMessage(
                error.message ||
                "Unable to load brands"
            );


        } finally {

            setLoadingBrands(false);
        }
    }


    // =====================================================
    // INPUT CHANGE
    //
    // Used for:
    // name
    // description
    // price
    // unit
    // quantity
    // subCategory
    // brand
    // =====================================================

    function handleChange(event) {

        const {
            name,
            value
        } = event.target;

        console.log(
                "FIELD:",
                name,
                "VALUE:",
                value
            );
        setForm(prev => ({

            ...prev,

            [name]: value

        }));


        // =================================================
        // WHEN SUBCATEGORY CHANGES
        //
        // Load brands for selected subcategory
        // =================================================

        if (name === "subCategoryId") {

            // Clear previously selected brand

            setForm(prev => ({

                ...prev,

                subCategoryId: value,

                brandId: ""

            }));


            // Clear old brands

            setBrands([]);


            // Load new brands

            if (value) {

                loadBrands(value);

            }

        }
    }


    // =====================================================
    // CATEGORY CHANGE
    //
    // Category changes:
    //
    // 1. Set category
    // 2. Clear subcategory
    // 3. Clear brand
    // 4. Clear brands
    // 5. Load subcategories
    // =====================================================

    async function handleCategoryChange(event) {

        const categoryId =
            event.target.value;


        console.log(
            "Selected category:",
            categoryId
        );


        // Reset dependent fields

        setForm(prev => ({

            ...prev,

            categoryId: categoryId,

            subCategoryId: "",

            brandId: ""

        }));


        // Clear old data

        setSubCategories([]);

        setBrands([]);


        // No category selected

        if (!categoryId) {

            return;
        }


        // Load subcategories

        await loadSubCategories(
            categoryId
        );
    }


    // =====================================================
    // ADD BRAND BUTTON
    //
    // Opens AddBrandModal
    // =====================================================

    function handleAddBrand() {

        if (!form.subCategoryId) {

            setErrorMessage(
                "Please select a subcategory first"
            );

            return;
        }


        setErrorMessage("");

        setShowBrandModal(true);
    }


    // =====================================================
    // BRAND CREATED
    //
    // Called by AddBrandModal after:
    //
    // 1. Brand is created
    // 2. Brand is assigned to subcategory
    //
    // Then we:
    //
    // 3. Add it to dropdown
    // 4. Automatically select it
    // =====================================================

    function handleBrandCreated(
        brand
    ) {

        console.log(
            "New brand:",
            brand
        );


        // Add new brand to existing list

        setBrands(prev => {

            // Avoid duplicate brand

            const alreadyExists =
                prev.some(
                    item =>
                        item.brandId ===
                        brand.brandId
                );


            if (alreadyExists) {

                return prev;
            }


            return [
                ...prev,
                brand
            ];
        });


        // Automatically select new brand

        setForm(prev => ({

            ...prev,

            brandId:
                brand.brandId

        }));


        // Show success message

        setMessage(
            `${brand.name} added successfully`
        );


        // Close modal

        setShowBrandModal(false);
    }


    // =====================================================
    // IMAGE CHANGE
    // =====================================================

    function handleImageChange(event) {

        const file =
            event.target.files?.[0];


        if (!file) {

            return;
        }


        // Check file type

        if (
            !ALLOWED_TYPES.includes(
                file.type
            )
        ) {

            setErrorMessage(
                "Only PNG, JPG, JPEG and WEBP images are allowed"
            );


            event.target.value = "";

            setImage(null);

            setImagePreview("");

            return;
        }


        // Maximum 5 MB

        const maxSize =
            5 * 1024 * 1024;


        if (file.size > maxSize) {

            setErrorMessage(
                "Image size must be less than 5 MB"
            );


            event.target.value = "";

            setImage(null);

            setImagePreview("");

            return;
        }


        // Save image

        setImage(file);

        setErrorMessage("");


        // Create preview

        const previewUrl =
            URL.createObjectURL(file);


        setImagePreview(
            previewUrl
        );
    }


    // =====================================================
    // REMOVE IMAGE
    // =====================================================

    function removeImage() {

        setImage(null);

        setImagePreview("");


        const input =
            document.getElementById(
                "product-image"
            );


        if (input) {

            input.value = "";
        }
    }


    // =====================================================
    // SUBMIT PRODUCT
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
                "Product name is required"
            );

            return;
        }


        if (!form.price) {

            setErrorMessage(
                "Product price is required"
            );

            return;
        }


        if (!form.categoryId) {

            setErrorMessage(
                "Please select a category"
            );

            return;
        }


        if (!form.subCategoryId) {

            setErrorMessage(
                "Please select a subcategory"
            );

            return;
        }


        if (!form.quantity) {

            setErrorMessage(
                "Quantity is required"
            );

            return;
        }


        if (!image) {

            setErrorMessage(
                "Please select a product image"
            );

            return;
        }


        try {

            setLoading(true);


            // =================================================
            // CREATE FORMDATA
            // =================================================

            const formData =
                new FormData();


            formData.append(
                "name",
                form.name
            );


            formData.append(
                "description",
                form.description
            );


            formData.append(
                "price",
                form.price
            );


            if (form.discountPrice) {

                formData.append(
                    "discountPrice",
                    form.discountPrice
                );
            }


            formData.append(
                "unit",
                form.unit
            );


            formData.append(
                "subCategoryId",
                form.subCategoryId
            );


            // Brand is optional

            if (form.brandId) {

                formData.append(
                    "brandId",
                    form.brandId
                );
            }


            formData.append(
                "quantity",
                form.quantity
            );


            formData.append(
                "image",
                image
            );


            console.log(
                "Creating product..."
            );


            // =================================================
            // CREATE PRODUCT API
            // =================================================

            const response =
                await fetch(
                    `${API_URL}/products`,
                    {
                        method: "POST",

                        body: formData
                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message ||
                    `Failed to create product: ${response.status}`
                );
            }


            console.log(
                "Product created:",
                data
            );


            setMessage(
                "Product created successfully"
            );


            // =================================================
            // RESET FORM
            // =================================================

            setForm({

                name: "",
                description: "",

                price: "",
                discountPrice: "",

                unit: "",

                categoryId: "",
                subCategoryId: "",
                brandId: "",

                quantity: ""

            });


            setSubCategories([]);

            setBrands([]);


            removeImage();


        } catch (error) {

            console.error(
                "Product creation error:",
                error
            );


            setErrorMessage(
                error.message ||
                "Unable to create product"
            );


        } finally {

            setLoading(false);
        }
    }


    // =====================================================
    // UI
    // =====================================================

    return (

        <div className="new-product-page">

            <div className="new-product-container">


                {/* =================================================
                    PAGE HEADER
                ================================================= */}

                <div className="page-header">

                    <div>

                        <h1>
                            Add Product
                        </h1>

                        <p>
                            Add a new grocery product
                        </p>

                    </div>

                </div>


                {/* =================================================
                    SUCCESS MESSAGE
                ================================================= */}

                {message && (

                    <div className="success-message">

                        {message}

                    </div>

                )}


                {/* =================================================
                    ERROR MESSAGE
                ================================================= */}

                {errorMessage && (

                    <div className="error-message">

                        {errorMessage}

                    </div>

                )}


                {/* =================================================
                    PRODUCT FORM
                ================================================= */}

                <form
                    onSubmit={handleSubmit}
                    className="product-form"
                >


                    {/* =================================================
                        PRODUCT INFORMATION
                    ================================================= */}

                    <ProductInformation
                        form={form}
                        handleChange={handleChange}
                    />


                    {/* =================================================
                        CATEGORY / SUBCATEGORY / BRAND
                    ================================================= */}

                    <ProductCategory
                        form={form}

                        categories={
                            categories
                        }

                        subCategories={
                            subCategories
                        }

                        brands={
                            brands
                        }

                        loadingSubCategories={
                            loadingSubCategories
                        }

                        loadingBrands={
                            loadingBrands
                        }

                        handleChange={
                            handleChange
                        }

                        handleCategoryChange={
                            handleCategoryChange
                        }

                        handleAddBrand={
                            handleAddBrand
                        }
                    />


                    {/* =================================================
                        PRICING
                    ================================================= */}

                    <ProductPricing
                        form={form}
                        handleChange={handleChange}
                    />


                    {/* =================================================
                        IMAGE UPLOAD
                    ================================================= */}

                    <ProductImageUpload
                        image={image}
                        imagePreview={
                            imagePreview
                        }
                        handleImageChange={
                            handleImageChange
                        }
                        removeImage={
                            removeImage
                        }
                    />


                    {/* =================================================
                        FORM ACTIONS
                    ================================================= */}

                    <ProductFormActions
                        loading={loading}
                    />

                </form>


                {/* =====================================================
                    ADD BRAND MODAL
                   
                    The selected subcategory is passed to the modal.
                   
                    Example:
                   
                    Category: Grocery
                    Subcategory: Oils
                   
                    Modal knows:
                   
                    subCategoryId = SUB-123
                    subCategoryName = Oils
                ===================================================== */}

                <AddBrandModal

                    isOpen={
                        showBrandModal
                    }

                    subCategoryId={
                        form.subCategoryId
                    }

                    subCategoryName={

                        subCategories.find(
                            sub =>
                                sub.subCategoryId ===
                                form.subCategoryId
                        )?.name || ""

                    }

                    onClose={() =>
                        setShowBrandModal(
                            false
                        )
                    }

                    onBrandCreated={
                        handleBrandCreated
                    }

                />

            </div>

        </div>
    );
}


export default NewProduct;