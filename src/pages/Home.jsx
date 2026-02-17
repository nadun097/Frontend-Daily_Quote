import React, { useState, useEffect } from "react";
import QuoteCard from "../components/QuoteCard";
import { getRandomQuote } from "../services/quoteService";

const Home = () => {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchRandomQuote = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getRandomQuote();
      setQuote(data);
    } catch (err) {
      setError("Failed to load quote. Make sure the backend server is running.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRandomQuote();
  }, []);

  return (
    <div className="page-container">
      <div className="home-content">
        <h1 className="page-title">Daily Quote</h1>
        <p className="page-subtitle">
          Get inspired with a random quote every day
        </p>

        {loading && <p className="loading-text">Loading quote...</p>}
        
        {error && (
          <div className="error-message">
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && quote && <QuoteCard quote={quote} />}

        <button
          onClick={fetchRandomQuote}
          disabled={loading}
          className="btn btn-primary"
        >
          {loading ? "Loading..." : "Get Another Quote"}
        </button>
      </div>
    </div>
  );
};

export default Home;
