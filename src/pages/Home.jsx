import { useState, useEffect, useCallback } from "react";
import { useAuthContext } from "@asgardeo/auth-react";
import MainLayout from "../layouts/MainLayout.jsx";
import CreateQuote from "../components/CreateQuote.jsx";
import QuoteCard from "../components/QuoteCard.jsx";
import { getAllQuotes, setAuthToken } from "../services/quoteService.js";
import "./Home.css";

function Home() {
  const { getAccessToken } = useAuthContext();
  const [quotes, setQuotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState("");

  // Attach access token to Axios and fetch quotes
  const loadQuotes = useCallback(async () => {
    setLoading(true);
    setFetchError("");
    try {
      const token = await getAccessToken();
      setAuthToken(token);
      const data = await getAllQuotes();
      setQuotes(data);
    } catch {
      setFetchError("Unable to load quotes. Please refresh the page.");
    } finally {
      setLoading(false);
    }
  }, [getAccessToken]);

  useEffect(() => {
    loadQuotes();
  }, [loadQuotes]);

  return (
    <MainLayout>
      <CreateQuote onQuoteCreated={loadQuotes} />

      <section className="feed">
        <h2 className="feed__title">All Quotes</h2>

        {loading && (
          <div className="feed__spinner-wrap">
            <div className="spinner" />
          </div>
        )}

        {!loading && fetchError && (
          <div className="feed__error">{fetchError}</div>
        )}

        {!loading && !fetchError && quotes.length === 0 && (
          <div className="feed__empty">
            No quotes yet. Be the first to share one.
          </div>
        )}

        {!loading && !fetchError && quotes.length > 0 && (
          <div className="feed__list">
            {quotes.map((q) => (
              <QuoteCard key={q.id} quote={q} />
            ))}
          </div>
        )}
      </section>
    </MainLayout>
  );
}

export default Home;
