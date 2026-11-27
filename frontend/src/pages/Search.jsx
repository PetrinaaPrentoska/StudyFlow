import { useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Search() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();

    if (!query.trim()) {
      setError("Внеси збор за пребарување.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await api.get("/search", {
        params: { q: query.trim() },
      });

      setResults(response.data.results || {});
    } catch (err) {
      setError(err.response?.data?.message || "Пребарувањето не беше успешно.");
      setResults(null);
    } finally {
      setLoading(false);
    }
  };

  const subjects = results?.subjects || [];
  const tasks = results?.tasks || [];
  const materials = results?.materials || [];

  const totalResults = subjects.length + tasks.length + materials.length;

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Пребарување</h1>
          <p>Пронајди предмети, задачи и материјали на едно место.</p>
        </div>
      </div>

      <div className="global-search-card">
        <form onSubmit={handleSearch} className="global-search-form">
          <span>⌕</span>

          <input
            type="text"
            placeholder="Пребарај предмет, задача или материјал..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <button type="submit" className="primary-button" disabled={loading}>
            {loading ? "..." : "Пребарај"}
          </button>
        </form>
      </div>

      {error && <div className="dashboard-error">{error}</div>}

      {loading && (
        <div className="loading-message">Се пребаруваат податоците...</div>
      )}

      {results && !loading && (
        <>
          <div className="search-results-heading">
            <h2>Резултати</h2>
            <span>{totalResults} пронајдени резултати</span>
          </div>

          {totalResults === 0 ? (
            <div className="details-empty">
              Не се пронајдени резултати за „{query}“.
            </div>
          ) : (
            <div className="search-results-list">
              {subjects.map((subject) => (
                <div className="search-result-card" key={subject._id}>
                  <div className="search-result-icon subject-result">📚</div>

                  <div className="search-result-info">
                    <span>ПРЕДМЕТ</span>
                    <h3>{subject.name}</h3>
                    <p>
                      {subject.code || "Без код"}
                      {subject.professor ? ` · ${subject.professor}` : ""}
                    </p>
                  </div>

                  <Link to={`/subjects/${subject._id}`}>Отвори →</Link>
                </div>
              ))}

              {tasks.map((task) => (
                <div className="search-result-card" key={task._id}>
                  <div className="search-result-icon task-result">✓</div>

                  <div className="search-result-info">
                    <span>ЗАДАЧА</span>
                    <h3>{task.title}</h3>
                    <p>{task.subject?.name || "Без предмет"}</p>
                  </div>

                  <Link to="/tasks">Отвори →</Link>
                </div>
              ))}

              {materials.map((material) => (
                <div className="search-result-card" key={material._id}>
                  <div className="search-result-icon material-result">▤</div>

                  <div className="search-result-info">
                    <span>МАТЕРИЈАЛ</span>
                    <h3>{material.title}</h3>
                    <p>{material.subject?.name || "Без предмет"}</p>
                  </div>

                  <Link to="/materials">Отвори →</Link>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Search;
