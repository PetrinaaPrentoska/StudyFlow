import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [subjects, setSubjects] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    subject: "",
    type: "homework",
    deadline: "",
    priority: "medium",
    status: "pending",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [tasksResponse, subjectsResponse] = await Promise.all([
          api.get("/tasks"),
          api.get("/subjects"),
        ]);

        const tasks = tasksResponse.data.tasks || tasksResponse.data;
        const subjectsData =
          subjectsResponse.data.subjects || subjectsResponse.data;

        const task = tasks.find((item) => item._id === id);

        setSubjects(subjectsData);

        if (!task) {
          setError("Задачата не е пронајдена.");
          return;
        }

        setFormData({
          title: task.title || "",
          description: task.description || "",
          subject: task.subject?._id || task.subject || "",
          type: task.type || "homework",
          deadline: task.deadline
            ? new Date(task.deadline).toISOString().slice(0, 16)
            : "",
          priority: task.priority || "medium",
          status: task.status || "pending",
        });
      } catch (err) {
        setError(
          err.response?.data?.message || "Не може да се вчита задачата.",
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

      await api.put(`/tasks/${id}`, formData);

      navigate("/tasks");
    } catch (err) {
      setError(
        err.response?.data?.message || "Задачата не може да се ажурира.",
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="loading-message">Се вчитува задачата...</div>;
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Уреди задача</h1>
          <p>Промени ги информациите за задачата.</p>
        </div>
      </div>

      <form className="subject-form-card" onSubmit={handleSubmit}>
        {error && <div className="dashboard-error">{error}</div>}

        <div className="subject-form-grid">
          <div className="form-group">
            <label>Наслов на задачата *</label>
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
            <label>Тип на задача</label>
            <select name="type" value={formData.type} onChange={handleChange}>
              <option value="homework">Домашна задача</option>
              <option value="exam">Испит</option>
              <option value="project">Проект</option>
              <option value="seminar">Семинарска работа</option>
              <option value="other">Друго</option>
            </select>
          </div>

          <div className="form-group">
            <label>Рок за завршување *</label>
            <input
              type="datetime-local"
              name="deadline"
              value={formData.deadline}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Приоритет</label>
            <select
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
            <label>Статус</label>
            <select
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
            onClick={() => navigate("/tasks")}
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

export default EditTask;
