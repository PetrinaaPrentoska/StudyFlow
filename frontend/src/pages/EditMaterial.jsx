import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditMaterial() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    type: "pdf",
    url: "",
    fileName: "",
    subject: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [materialsResponse, subjectsResponse] = await Promise.all([
          api.get("/materials"),
          api.get("/subjects"),
        ]);

        const materials =
          materialsResponse.data.materials || materialsResponse.data;

        const subjectsData =
          subjectsResponse.data.subjects || subjectsResponse.data;

        const material = materials.find((item) => item._id === id);

        setSubjects(subjectsData);

        if (!material) {
          setError("Материјалот не е пронајден.");
          return;
        }

        setFormData({
          title: material.title || "",
          description: material.description || "",
          type: material.type || "pdf",
          url: material.url || "",
          fileName: material.fileName || "",
          subject: material.subject?._id || material.subject || "",
        });
      } catch (err) {
        setError(
          err.response?.data?.message || "Не може да се вчита материјалот.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchData();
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

      await api.put(`/materials/${id}`, formData);

      navigate("/materials");
    } catch (err) {
      setError(
        err.response?.data?.message || "Материјалот не може да се ажурира.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="loading-message">Се вчитува материјалот...</div>;
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Уреди материјал</h1>
          <p>Ажурирај ги информациите за материјалот.</p>
        </div>
      </div>

      <form className="subject-form-card" onSubmit={handleSubmit}>
        {error && <div className="dashboard-error">{error}</div>}

        <div className="subject-form-grid">
          <div className="form-group">
            <label>Наслов *</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Предмет *</label>
            <select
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
            <label>Тип на материјал</label>
            <select name="type" value={formData.type} onChange={handleChange}>
              <option value="pdf">PDF документ</option>
              <option value="presentation">Презентација</option>
              <option value="link">Линк</option>
              <option value="note">Белешка</option>
              <option value="book">Книга</option>
              <option value="other">Друго</option>
            </select>
          </div>

          <div className="form-group">
            <label>URL адреса</label>
            <input
              type="url"
              name="url"
              value={formData.url}
              onChange={handleChange}
              placeholder="https://example.com"
            />
          </div>

          <div className="form-group">
            <label>Име на датотека</label>
            <input
              name="fileName"
              value={formData.fileName}
              onChange={handleChange}
              placeholder="materials.pdf"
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
            onClick={() => navigate("/materials")}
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

export default EditMaterial;
