import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import api from "../services/api";

function Materials() {
  const navigate = useNavigate();
  const [materials, setMaterials] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMaterials = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/materials");
      const data = response.data.materials || response.data;

      setMaterials(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Не може да се вчитаат материјалите.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMaterials();
  }, []);

  const handleDelete = async (materialId) => {
    const confirmed = window.confirm(
      "Дали сте сигурни дека сакате да го избришете овој материјал?",
    );

    if (!confirmed) return;

    try {
      await api.delete(`/materials/${materialId}`);

      setMaterials((previous) =>
        previous.filter((material) => material._id !== materialId),
      );
    } catch (err) {
      setError(
        err.response?.data?.message || "Не може да се избрише материјалот.",
      );
    }
  };

  const typeLabels = {
    pdf: "PDF документ",
    presentation: "Презентација",
    link: "Линк",
    note: "Белешка",
    book: "Книга",
    other: "Друго",
  };

  const filteredMaterials = materials.filter((material) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      material.title.toLowerCase().includes(searchText) ||
      (material.description || "").toLowerCase().includes(searchText) ||
      (material.subject?.name || "").toLowerCase().includes(searchText);

    const matchesType = typeFilter === "all" || material.type === typeFilter;

    return matchesSearch && matchesType;
  });

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Материјали за учење</h1>
          <p>Организирај ги документите, белешките и ресурсите.</p>
        </div>

        <Link to="/materials/new" className="primary-button">
          + Додади материјал
        </Link>
      </div>

      <div className="materials-toolbar">
        <input
          type="text"
          placeholder="Пребарај материјали..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
        >
          <option value="all">Сите типови</option>
          <option value="pdf">PDF документи</option>
          <option value="presentation">Презентации</option>
          <option value="link">Линкови</option>
          <option value="note">Белешки</option>
          <option value="book">Книги</option>
          <option value="other">Друго</option>
        </select>
      </div>

      {error && <div className="dashboard-error">{error}</div>}

      {loading ? (
        <div className="loading-message">Се вчитуваат материјалите...</div>
      ) : filteredMaterials.length === 0 ? (
        <div className="details-empty">Нема пронајдени материјали.</div>
      ) : (
        <div className="materials-grid">
          {filteredMaterials.map((material) => (
            <div className="material-card" key={material._id}>
              <div className="material-card-top">
                <div className="material-card-icon">▤</div>

                <button
                  className="delete-task-button"
                  onClick={() => handleDelete(material._id)}
                  title="Избриши материјал"
                >
                  ×
                </button>
                <button
                  className="secondary-button"
                  onClick={() => navigate(`/materials/${material._id}/edit`)}
                >
                  Уреди
                </button>
              </div>

              <div className="material-card-content">
                <span className="material-type">
                  {typeLabels[material.type] || "Материјал"}
                </span>

                <h3>{material.title}</h3>

                <p>{material.description || "Нема дополнителен опис."}</p>
              </div>

              <div className="material-card-footer">
                <span>{material.subject?.name || "Без предмет"}</span>

                {material.url && (
                  <a href={material.url} target="_blank" rel="noreferrer">
                    Отвори →
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Materials;
