import React from "react";

const QuoteCard = ({ quote, showAuthor = true }) => {
  if (!quote) {
    return (
      <div className="quote-card">
        <p className="quote-text">No quote available</p>
      </div>
    );
  }

  return (
    <div className="quote-card">
      <div className="quote-content">
        <p className="quote-text">"{quote.text || quote.quote}"</p>
        {showAuthor && (
          <p className="quote-author">— {quote.author || "Unknown"}</p>
        )}
      </div>
    </div>
  );
};

export default QuoteCard;
