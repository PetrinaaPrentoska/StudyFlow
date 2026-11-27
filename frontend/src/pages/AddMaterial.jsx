import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import api from "../services/api";

function AddMaterial() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState([]);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "pdf",
    url: "",
    fileName: "",
    subject: searchParams.get("subject") || "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        const response = await api.get("/subjects");
        const data = response.data.subjects || response.data;
        setSubjects(data);
      } catch (err) {
        setError("Не може да се вчитаат предметите.");
      }
    };

    fetchSubjects();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/materials", formData);
      navigate("/materials");
    } catch (err) {
      setError(
        err.response?.data?.message || "Не може да се додаде материјалот.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Додади материјал</h1>
          <p>Зачувај нов ресурс за учење и поврзи го со предмет.</p>
        </div>
      </div>

      <div className="subject-form-card task-form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-section-title">Информации за материјалот</div>

          <div className="subject-form-grid">
            <div className="form-group">
              <label htmlFor="title">Наслов *</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="На пример: Предавање 1"
                value={formData.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Предмет *</label>
              <select
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
              >
                <option value="">Избери предмет</option>

                {subjects.map((subject) => (
                  <option key={subject._id} value={subject._id}>
                    {subject.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="type">Тип на материјал</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="pdf">PDF документ</option>
                <option value="presentation">Презентација</option>
                <option value="link">Линк</option>
                <option value="note">Белешка</option>
                <option value="book">Книга</option>
                <option value="other">Друго</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="fileName">Име на датотека</label>
              <input
                id="fileName"
                name="fileName"
                type="text"
                placeholder="На пример: lecture-01.pdf"
                value={formData.fileName}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="url">URL адреса</label>
              <input
                id="url"
                name="url"
                type="url"
                placeholder="https://example.com/material"
                value={formData.url}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Опис</label>
            <textarea
              id="description"
              name="description"
              rows="5"
              placeholder="Додади краток опис на материјалот..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {error && <div className="dashboard-error">{error}</div>}

          <div className="subject-form-actions">
            <Link to="/materials" className="cancel-button">
              Откажи
            </Link>

            <button
              type="submit"
              className="primary-button"
              disabled={loading || subjects.length === 0}
            >
              {loading ? "Се зачувува..." : "Зачувај материјал"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMaterial;
