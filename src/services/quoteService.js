import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api/quotes";

// Get random quote (public)
export const getRandomQuote = async () => {
  try {
    const response = await axios.get(`${API_BASE_URL}/random`);
    return response.data;
  } catch (error) {
    console.error("Error fetching random quote:", error);
    throw error;
  }
};

// Get all quotes (protected)
export const getAllQuotes = async (token) => {
  try {
    const response = await axios.get(API_BASE_URL, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error fetching quotes:", error);
    throw error;
  }
};

// Create new quote (protected)
export const createQuote = async (quoteData, token) => {
  try {
    const response = await axios.post(API_BASE_URL, quoteData, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error creating quote:", error);
    throw error;
  }
};

// Delete quote (protected)
export const deleteQuote = async (id, token) => {
  try {
    const response = await axios.delete(`${API_BASE_URL}/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error("Error deleting quote:", error);
    throw error;
  }
};
