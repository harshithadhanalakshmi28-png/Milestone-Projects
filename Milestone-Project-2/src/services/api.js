import axios from "axios";

const API_URL = "https://fakestoreapi.com";

// Fetch all products
export const getProducts = async () => {
    const response = await axios.get(`${API_URL}/products`);
    return response.data;
};

// Fetch a single product
export const getProductById = async (id) => {
    const response = await axios.get(`${API_URL}/products/${id}`);
    return response.data;
};

// Fetch all categories
export const getCategories = async () => {
    const response = await axios.get(`${API_URL}/products/categories`);
    return response.data;
};

// Fetch products by category
export const getProductsByCategory = async (category) => {
    const response = await axios.get(
        `${API_URL}/products/category/${encodeURIComponent(category)}`
    );
    return response.data;
};