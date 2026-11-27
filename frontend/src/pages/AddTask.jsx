import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import api from "../services/api";

function AddTask() {
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState([]);
  const [searchParams] = useSearchParams();
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    subject: searchParams.get("subject") || "",
    type: "homework",
    deadline: "",
    priority: "medium",
    status: "pending",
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
      await api.post("/tasks", formData);
      navigate("/tasks");
    } catch (err) {
      setError(err.response?.data?.message || "Не може да се додаде задачата.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Додади задача</h1>
          <p>Внеси ги информациите за новата задача.</p>
        </div>
      </div>

      <div className="subject-form-card task-form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-section-title">Информации за задачата</div>

          <div className="subject-form-grid">
            <div className="form-group">
              <label htmlFor="title">Наслов на задачата *</label>
              <input
                id="title"
                name="title"
                type="text"
                placeholder="На пример: Подготовка за испит"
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
              <label htmlFor="type">Тип на задача</label>
              <select
                id="type"
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="homework">Домашна задача</option>
                <option value="exam">Испит</option>
                <option value="project">Проект</option>
                <option value="seminar">Семинарска</option>
                <option value="other">Друго</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="deadline">Рок *</label>
              <input
                id="deadline"
                name="deadline"
                type="datetime-local"
                value={formData.deadline}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="priority">Приоритет</label>
              <select
                id="priority"
                name="priority"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="low">Низок</option>
                <option value="medium">Среден</option>
                <option value="high">Висок</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="status">Статус</label>
              <select
                id="status"
                name="status"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="pending">На чекање</option>
                <option value="in-progress">Во тек</option>
                <option value="completed">Завршена</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Опис</label>
            <textarea
              id="description"
              name="description"
              rows="5"
              placeholder="Додади дополнителни информации за задачата..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>

          {error && <div className="dashboard-error">{error}</div>}

          <div className="subject-form-actions">
            <Link to="/tasks" className="cancel-button">
              Откажи
            </Link>

            <button
              type="submit"
              className="primary-button"
              disabled={loading || subjects.length === 0}
            >
              {loading ? "Се зачувува..." : "Зачувај задача"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddTask;
