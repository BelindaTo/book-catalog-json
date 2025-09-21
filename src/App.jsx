import React from "react";
import "./App.css";
import books from "../data/books.json";
import BookCard from "./components/bookcard.jsx"; 
import AddButton from "./components/addbutton.jsx";

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>Book Catalog</h1>
      </header>

      <main className="main">
        <div className="catalog-grid">
          <AddButton />
          {books.map((b) => (
            <BookCard key={b.isbn13 || b.isbn || b.title} book={b} />
          ))}
        </div>
      </main>

      <footer className="footer">© Belinda To, 2025</footer>
    </div>
  );
}
