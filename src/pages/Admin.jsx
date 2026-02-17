import React, { useState, useEffect } from "react";
import { useAuthContext } from "@asgardeo/auth-react";
import {
  getAllQuotes,
  createQuote,
  deleteQuote,
} from "../services/quoteService";

const Admin = () => {
  const { getAccessToken } = useAuthContext();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    text: "",
    author: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const fetchQuotes = async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await getAccessToken();
      const data = await getAllQuotes(token);
      setQuotes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError("Failed to load quotes. Make sure you're authenticated.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuotes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.text.trim()) {
      alert("Please enter a quote");
      return;
    }

    setSubmitting(true);
    setError(null);
    
    try {
      const token = await getAccessToken();
      await createQuote(formData, token);
      setFormData({ text: "", author: "" });
      fetchQuotes();
    } catch (err) {
      setError("Failed to create quote");
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this quote?")) {
      return;
    }

    try {
      const token = await getAccessToken();
      await deleteQuote(id, token);
      fetchQuotes();
    } catch (err) {
      setError("Failed to delete quote");
      console.error(err);
    }
  };

  return (
    <div className="page-container">
      <div className="admin-content">
        <h1 className="page-title">Admin Panel</h1>
        <p className="page-subtitle">Manage your quotes</p>

        {/* Add Quote Form */}
        <div className="admin-section">
          <h2 className="section-title">Add New Quote</h2>
          <form onSubmit={handleSubmit} className="quote-form">
            <div className="form-group">
              <label htmlFor="text">Quote*</label>
              <textarea
                id="text"
                name="text"
                value={formData.text}
                onChange={handleInputChange}
                placeholder="Enter quote text..."
                rows="4"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="author">Author</label>
              <input
                type="text"
                id="author"
                name="author"
                value={formData.author}
                onChange={handleInputChange}
                placeholder="Enter author name..."
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary"
            >
              {submitting ? "Adding..." : "Add Quote"}
            </button>
          </form>
        </div>

        {/* All Quotes List */}
        <div className="admin-section">
          <h2 className="section-title">All Quotes</h2>
          
          {error && (
            <div className="error-message">
              <p>{error}</p>
            </div>
          )}

          {loading ? (
            <p className="loading-text">Loading quotes...</p>
          ) : (
            <div className="quotes-list">
              {quotes.length === 0 ? (
                <p className="empty-message">No quotes yet. Add some!</p>
              ) : (
                quotes.map((quote) => (
                  <div key={quote.id} className="quote-item">
                    <div className="quote-item-content">
                      <p className="quote-item-text">
                        "{quote.text || quote.quote}"
                      </p>
                      <p className="quote-item-author">
                        — {quote.author || "Unknown"}
                      </p>
                    </div>
                    <button
                      onClick={() => handleDelete(quote.id)}
                      className="btn btn-danger btn-small"
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;
