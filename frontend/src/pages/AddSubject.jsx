import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";

function AddSubject() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    code: "",
    professor: "",
    semester: "",
    ects: "",
    year: "",
    category: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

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
      await api.post("/subjects", {
        ...formData,
        ects: formData.ects === "" ? 0 : Number(formData.ects),
        year: formData.year === "" ? undefined : Number(formData.year),
      });

      navigate("/subjects");
    } catch (err) {
      setError(
        err.response?.data?.message || "Не може да се додаде предметот.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <h1>Додади предмет</h1>
        <p>Внеси ги основните информации за новиот предмет.</p>
      </div>

      <div className="subject-form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-section-title">Основни информации</div>

          <div className="subject-form-grid">
            <div className="form-group">
              <label htmlFor="name">Име на предмет *</label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Пример: Веб програмирање"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="code">Код на предмет</label>
              <input
                id="code"
                name="code"
                type="text"
                placeholder="Пример: CS301"
                value={formData.code}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="professor">Професор</label>
              <input
                id="professor"
                name="professor"
                type="text"
                placeholder="Име на професор"
                value={formData.professor}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="semester">Семестар</label>
              <input
                id="semester"
                name="semester"
                type="text"
                placeholder="Пример: 6"
                value={formData.semester}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="ects">ЕКТС кредити</label>
              <input
                id="ects"
                name="ects"
                type="number"
                min="0"
                placeholder="Пример: 6"
                value={formData.ects}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="year">Академска година</label>
              <input
                id="year"
                name="year"
                type="number"
                min="1"
                placeholder="Пример: 2026"
                value={formData.year}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label htmlFor="category">Категорија</label>
              <input
                id="category"
                name="category"
                type="text"
                placeholder="Пример: Програмирање"
                value={formData.category}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Опис на предметот</label>
            <textarea
              id="description"
              name="description"
              rows="5"
              placeholder="Внеси краток опис на предметот..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {error && <div className="dashboard-error">{error}</div>}

          <div className="subject-form-actions">
            <Link to="/subjects" className="cancel-button">
              Откажи
            </Link>

            <button type="submit" className="primary-button" disabled={loading}>
              {loading ? "Се зачувува..." : "Зачувај предмет"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddSubject;
