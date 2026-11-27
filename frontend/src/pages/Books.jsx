import { useState } from "react";
import api from "../services/api";

function Books() {
  const [search, setSearch] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!search.trim()) {
      setError("Внеси наслов или автор на книга.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSearched(true);

      const response = await api.get("/books", {
        params: { q: search.trim() },
      });

      setBooks(response.data.books || []);
    } catch (err) {
      setError(err.response?.data?.message || "Пребарувањето не беше успешно.");
      setBooks([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Библиотека на книги</h1>
          <p>Пронајди книги и дополнителни ресурси за учење.</p>
        </div>
      </div>

      <div className="books-search-card">
        <div className="books-search-heading">
          <span className="books-search-icon">⌕</span>
          <div>
            <h2>Пребарај книги</h2>
            <p>Пребарувај според наслов или име на автор.</p>
          </div>
        </div>

        <form onSubmit={handleSearch} className="books-search-form">
          <input
            type="text"
            placeholder="На пример: Computer Science..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button type="submit" className="primary-button" disabled={loading}>
            {loading ? "Пребарувам..." : "Пребарај"}
          </button>
        </form>

        <div className="books-source">
          Податоците се преземаат од Open Library.
        </div>
      </div>

      {error && <div className="dashboard-error">{error}</div>}

      {loading && (
        <div className="loading-message">Се пребаруваат книгите...</div>
      )}

      {!loading && searched && books.length === 0 && !error && (
        <div className="details-empty">
          Не се пронајдени книги. Обиди се со друг наслов или автор.
        </div>
      )}

      {!loading && books.length > 0 && (
        <>
          <div className="books-results-heading">
            <h2>Резултати од пребарувањето</h2>
            <span>{books.length} пронајдени книги</span>
          </div>

          <div className="books-grid">
            {books.map((book) => (
              <div className="book-card" key={book.key}>
                <div className="book-cover">
                  {book.cover ? (
                    <img
                      src={book.cover}
                      alt={`Насловна страница: ${book.title}`}
                    />
                  ) : (
                    <div className="book-no-cover">
                      <span>▤</span>
                      <small>Нема слика</small>
                    </div>
                  )}
                </div>

                <div className="book-information">
                  <h3>{book.title}</h3>

                  <p>{book.author || "Непознат автор"}</p>

                  {book.year && <span>Година: {book.year}</span>}

                  <a
                    href={`https://openlibrary.org${book.key}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Повеќе информации →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default Books;
