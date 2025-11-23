// frontend/src/utils/api.js

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:5000/api';

/**
 * Helper to get authentication headers
 */
const getAuthHeaders = (token = null) => ({
    'Content-Type': 'application/json',
    // Check if token is available, otherwise skip Authorization header
    ...(token && { Authorization: `Bearer ${token}` }), 
});

// --- Existing getProducts (unchanged) ---
export const getProducts = async () => {
    // ... (Your existing getProducts code)
    try {
        const response = await fetch(`${API_BASE_URL}/products`);
        if (!response.ok) {
            console.error('Failed to fetch products:', response.statusText);
            return [];
        }
        return await response.json();
    } catch (error) {
        console.error('Network or parsing error while fetching products:', error);
        return [];
    }
};

// --- Updated loginUser (from Step 2) ---
export const loginUser = async (credentials) => {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(credentials),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed.');
    }

    return await response.json(); // Returns { user: {..., isAdmin}, token }
};

// --- Implemented registerUser ---
export const registerUser = async (userData) => {
    const response = await fetch(`${API_BASE_URL}/users/`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(userData),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Registration failed.');
    }

    // Assuming successful registration returns a user object or a confirmation
    return await response.json();
};

// --- Existing addProduct (from Step 2, for future steps) ---
export const addProduct = async (productData, token) => {
    const response = await fetch(`${API_BASE_URL}/products`, {
        method: 'POST',
        headers: getAuthHeaders(token),
        body: JSON.stringify(productData),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Failed to add product.');
    }

    return await response.json();
};


export const getProductById = async (id) => {
    try {
        const response = await fetch(`${API_BASE_URL}/products/${id}`);
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Failed to fetch product details.');
        }
        return await response.json();
    } catch (error) {
        console.error(`Network or parsing error while fetching product ${id}:`, error);
        throw error;
    }
};

export const updateProduct = async (id, productData, token) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'PUT', // Or PATCH, depending on your backend
        headers: getAuthHeaders(token),
        body: JSON.stringify(productData),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `Failed to update product ID: ${id}.`);
    }

    return await response.json(); // Returns the updated product object
};

export const deleteProduct = async (id, token) => {
    const response = await fetch(`${API_BASE_URL}/products/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders(token),
    });

    if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || `Failed to delete product ID: ${id}.`);
    }

    if (response.status === 204) {
        return { message: 'Product deleted successfully.' };
    }
    return await response.json(); 
};