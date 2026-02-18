import "./QuoteCard.css";

function formatDate(dateStr) {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function QuoteCard({ quote }) {
  const { username, content, createdAt } = quote;

  return (
    <div className="card quote-card">
      <p className="quote-card__content">{content}</p>
      <div className="quote-card__footer">
        <span className="quote-card__author">{username}</span>
        <span className="quote-card__date">{formatDate(createdAt)}</span>
      </div>
    </div>
  );
}

export default QuoteCard;
