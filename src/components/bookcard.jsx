import React from "react";

export default function BookCard({ book }) {
  const { title, image, price, url } = book;

  return (
    <div className="book-card">
      <div className="book-image">
        <img src={image} alt={`Cover of ${title || "book"}`} />
      </div>

      <div className="book-meta">
        <div className="book-price">{price ?? "—"}</div>
        {url ? (
          <a className="learn-more" href={url} target="_blank" rel="noreferrer">
            Learn more
          </a>
        ) : (
          <button className="view-button" disabled>Learn more</button>
        )}
      </div>
    </div>
  );
}
