import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditSubject() {
  const { id } = useParams();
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

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSubject = async () => {
      try {
        const response = await api.get("/subjects");
        const subjects = response.data.subjects || response.data;
        const subject = subjects.find((item) => item._id === id);

        if (!subject) {
          setError("Предметот не е пронајден.");
          return;
        }

        setFormData({
          name: subject.name || "",
          code: subject.code || "",
          professor: subject.professor || "",
          semester: subject.semester || "",
          ects: subject.ects ?? "",
          year: subject.year ?? "",
          category: subject.category || "",
          description: subject.description || "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message || "Не може да се вчита предметот.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSubject();
  }, [id]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");

      await api.put(`/subjects/${id}`, {
        ...formData,
        ects: formData.ects === "" ? 0 : Number(formData.ects),
        year: formData.year === "" ? null : Number(formData.year),
      });

      navigate(`/subjects/${id}`);
    } catch (err) {
      setError(
        err.response?.data?.message || "Предметот не може да се ажурира.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="loading-message">Се вчитува предметот...</div>;
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Уреди предмет</h1>
          <p>Ажурирај ги информациите за предметот.</p>
        </div>
      </div>

      <form className="subject-form-card" onSubmit={handleSubmit}>
        {error && <div className="dashboard-error">{error}</div>}

        <div className="subject-form-grid">
          <div className="form-group">
            <label>Име на предмет *</label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Код на предмет</label>
            <input name="code" value={formData.code} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Професор</label>
            <input
              name="professor"
              value={formData.professor}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Семестар</label>
            <input
              name="semester"
              value={formData.semester}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>ECTS кредити</label>
            <input
              type="number"
              name="ects"
              min="0"
              value={formData.ects}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Година</label>
            <input
              type="number"
              name="year"
              min="1"
              value={formData.year}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Категорија</label>
            <input
              name="category"
              value={formData.category}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Опис</label>
          <textarea
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        <div className="form-actions">
          <button
            type="button"
            className="secondary-button"
            onClick={() => navigate(`/subjects/${id}`)}
          >
            Откажи
          </button>

          <button type="submit" className="primary-button" disabled={saving}>
            {saving ? "Се зачувува..." : "Зачувај промени"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default EditSubject;
