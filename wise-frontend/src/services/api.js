import axios from 'axios';

const API_URL = '/api'; // Since we are using the Vite proxy, we just use '/api'

export const fetchProducts = async (location) => {
    const response = await axios.get(`${API_URL}/products/`, { params: { location } });
    return response.data;
};

// NEW: Fetch categories from Django
export const fetchCategories = async () => {
    const response = await axios.get(`${API_URL}/categories/`);
    return response.data;
};