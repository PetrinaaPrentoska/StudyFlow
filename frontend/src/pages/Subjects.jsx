import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Subjects() {
  const [subjects, setSubjects] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchSubjects = async () => {
    try {
      const response = await api.get("/subjects");
      setSubjects(response.data.subjects || response.data);
    } catch (err) {
      setError("Не може да се вчитаат предметите.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Дали сте сигурни дека сакате да го избришете овој предмет?",
    );

    if (!confirmed) return;

    try {
      await api.delete(`/subjects/${id}`);
      setSubjects((previous) =>
        previous.filter((subject) => subject._id !== id),
      );
    } catch (err) {
      setError("Предметот не може да се избрише.");
    }
  };

  const filteredSubjects = subjects.filter((subject) =>
    `${subject.name} ${subject.code || ""} ${subject.professor || ""}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  if (loading) {
    return <div className="dashboard-loading">Се вчитуваат предметите...</div>;
  }

  return (
    <div className="page-container subjects-page">
      <div className="page-heading">
        <div>
          <h1>Мои предмети</h1>
          <p>Организирај ги твоите предмети на едно место.</p>
        </div>

        <Link to="/subjects/new" className="primary-button">
          + Додади предмет
        </Link>
      </div>

      {error && <div className="dashboard-error">{error}</div>}

      <div className="subjects-toolbar">
        <div className="subjects-search">
          <span>⌕</span>
          <input
            type="text"
            placeholder="Пребарај предмет, код или професор..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="subjects-count">
          Вкупно: <strong>{filteredSubjects.length}</strong>
        </div>
      </div>

      {filteredSubjects.length === 0 ? (
        <div className="subjects-empty">
          <div className="empty-icon">📚</div>
          <h3>Нема пронајдени предмети</h3>
          <p>Додади нов предмет или промени го пребарувањето.</p>
        </div>
      ) : (
        <div className="subjects-grid">
          {filteredSubjects.map((subject) => (
            <div className="subject-card" key={subject._id}>
              <div className="subject-card-top">
                <div className="subject-icon">📘</div>

                <button
                  className="subject-delete"
                  onClick={() => handleDelete(subject._id)}
                  title="Избриши предмет"
                >
                  ×
                </button>
              </div>

              <h3>{subject.name}</h3>

              <p className="subject-code">{subject.code || "Без код"}</p>

              <div className="subject-details">
                <div>
                  <span>Професор</span>
                  <strong>{subject.professor || "Не е внесен"}</strong>
                </div>

                <div>
                  <span>Семестар</span>
                  <strong>{subject.semester || "Не е внесен"}</strong>
                </div>

                <div>
                  <span>ЕКТС</span>
                  <strong>{subject.ects ?? 0}</strong>
                </div>
              </div>

              <Link
                to={`/subjects/${subject._id}`}
                className="subject-details-link"
              >
                Детали за предметот →
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Subjects;
