import { useState } from "react";
import { createQuote } from "../services/quoteService.js";
import "./CreateQuote.css";

const MAX_CHARS = 300;

function CreateQuote({ onQuoteCreated }) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const remaining = MAX_CHARS - content.length;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) {
      setError("Quote cannot be empty.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await createQuote(content.trim());
      setContent("");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
      if (onQuoteCreated) onQuoteCreated();
    } catch {
      setError("Failed to post quote. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card create-quote">
      <h2 className="create-quote__title">Share a Quote</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="create-quote__field">
          <textarea
            className="create-quote__textarea"
            placeholder="Write an inspiring quote..."
            value={content}
            onChange={(e) =>
              setContent(e.target.value.slice(0, MAX_CHARS))
            }
            rows={4}
          />
          <span
            className={`create-quote__counter ${remaining <= 20 ? "create-quote__counter--warn" : ""}`}
          >
            {remaining} characters left
          </span>
        </div>
        {error && <p className="create-quote__error">{error}</p>}
        {success && (
          <p className="create-quote__success">Quote posted successfully.</p>
        )}
        <div className="create-quote__actions">
          <button
            type="submit"
            className="btn btn-secondary"
            disabled={loading}
          >
            {loading ? "Posting..." : "Post Quote"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateQuote;
