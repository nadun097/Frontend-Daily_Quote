import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:8080/api";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Set the Bearer token on all outgoing requests.
 * Called once after the user authenticates.
 */
export function setAuthToken(token) {
  if (token) {
    apiClient.defaults.headers.common["Authorization"] = `Bearer ${token}`;
  } else {
    delete apiClient.defaults.headers.common["Authorization"];
  }
}

/**
 * POST /quotes  — create a new quote.
 */
export async function createQuote(content) {
  const response = await apiClient.post("/quotes", { content });
  return response.data;
}

/**
 * GET /quotes  — fetch all quotes (newest first).
 */
export async function getAllQuotes() {
  const response = await apiClient.get("/quotes");
  const data = response.data;
  // Sort newest first in case backend does not guarantee order
  return [...data].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
}
