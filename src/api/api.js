import axios from "axios";

// API Base URL
const BASE_URL = "https://api.potterdb.com/v1";

// Create axios instance with default config
const apiClient = axios.create({
    baseURL: BASE_URL,
    timeout: 10000,
});

// Handle errors gracefully
apiClient.interceptors.response.use(
    (response) => response,
    (error) => {
        console.log("API Error:", error.message);
        throw new Error("Failed to fetch data. Please try again!");
    }
);

// Fetch Books with pagination
export const fetchBooks = async (page = 1) => {
    try {
        const response = await apiClient.get(`/books?page[number]=${page}&page[size]=15`);
        return response.data.data;
    } catch (error) {
        console.log("Error in fetchBooks:", error);
        throw error;
    }
};

// Fetch Characters with pagination
export const fetchCharacters = async (page = 1) => {
    try {
        const response = await apiClient.get(`/characters?page[number]=${page}&page[size]=15`);
        return response.data.data;
    } catch (error) {
        console.log("Error in fetchCharacters:", error);
        throw error;
    }
};

// Fetch Movies with pagination
export const fetchMovies = async (page = 1) => {
    try {
        const response = await apiClient.get(`/movies?page[number]=${page}&page[size]=15`);
        return response.data.data;
    } catch (error) {
        console.log("Error in fetchMovies:", error);
        throw error;
    }
};

export default apiClient;