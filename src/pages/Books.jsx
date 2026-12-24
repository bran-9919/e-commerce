import { useState } from "react";
import Book from "../components/Book.jsx";
import { bookPrice } from "../data.js";

export default function Books({ books: initialBooks }) {
  const [books, setBooks] = useState(initialBooks);

  function filterBooks(filter) {
    const sorted = books.slice();
    if (filter === "LOW_TO_HIGH") {
      sorted.sort((a, b) => bookPrice(a) - bookPrice(b));
    } else if (filter === "HIGH_TO_LOW") {
      sorted.sort((a, b) => bookPrice(b) - bookPrice(a));
    } else if (filter === "RATING") {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    setBooks(sorted);
  }

  return (
    <div id="books__body">
      <main id="books__main">
        <section>
          <div className="books__container">
            <div className="row">
              <div className="books__header">
                <h2 className="section__title books__header--title">All Books</h2>
                <select
                  id="filter"
                  defaultValue="DEFAULT"
                  onChange={(event) => filterBooks(event.target.value)}
                  aria-label="Sort books"
                >
                  <option value="DEFAULT" disabled>
                    Sort
                  </option>
                  <option value="LOW_TO_HIGH">Price, Low to High</option>
                  <option value="HIGH_TO_LOW">Price, High to Low</option>
                  <option value="RATING">Rating</option>
                </select>
              </div>
              <div className="books">
                {books.map((book) => (
                  <Book book={book} key={book.id} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
