import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../services/api";

function SubjectDetails() {
  const { id } = useParams();

  const [subject, setSubject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [materials, setMaterials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchSubjectDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const [subjectsResponse, tasksResponse, materialsResponse] =
          await Promise.all([
            api.get("/subjects"),
            api.get("/tasks"),
            api.get("/materials"),
          ]);

        const subjects =
          subjectsResponse.data.subjects || subjectsResponse.data;

        const allTasks = tasksResponse.data.tasks || tasksResponse.data;

        const allMaterials =
          materialsResponse.data.materials || materialsResponse.data;

        const selectedSubject = subjects.find((item) => item._id === id);

        if (!selectedSubject) {
          setError("Предметот не е пронајден.");
          return;
        }

        setSubject(selectedSubject);

        setTasks(
          allTasks.filter((task) => {
            const subjectId = task.subject?._id || task.subject;
            return subjectId === id;
          }),
        );

        setMaterials(
          allMaterials.filter((material) => {
            const subjectId = material.subject?._id || material.subject;
            return subjectId === id;
          }),
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Не може да се вчитаат деталите за предметот.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchSubjectDetails();
  }, [id]);

  const formatDate = (date) => {
    if (!date) return "Нема датум";

    return new Date(date).toLocaleDateString("mk-MK", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const getStatusLabel = (status) => {
    const statuses = {
      pending: "На чекање",
      "in-progress": "Во тек",
      completed: "Завршена",
    };

    return statuses[status] || status;
  };

  const getTypeLabel = (type) => {
    const types = {
      homework: "Домашна задача",
      exam: "Испит",
      project: "Проект",
      seminar: "Семинарска",
      other: "Друго",
    };

    return types[type] || type;
  };

  if (loading) {
    return <div className="loading-message">Се вчитуваат деталите...</div>;
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="dashboard-error">{error}</div>
        <Link to="/subjects" className="back-link">
          ← Назад кон предметите
        </Link>
      </div>
    );
  }

  if (!subject) return null;

  return (
    <div className="page-container">
      <Link to="/subjects" className="back-link">
        ← Назад кон предметите
      </Link>

      <div className="page-heading subject-details-heading">
        <div>
          <span className="details-category">
            {subject.category || "Предмет"}
          </span>
          <h1>{subject.name}</h1>
          <p>
            {subject.code || "Без код"}
            {subject.professor && ` • ${subject.professor}`}
          </p>
        </div>

        <Link to={`/subjects/${id}/edit`} className="primary-button">
          Уреди предмет
        </Link>
      </div>

      <div className="subject-info-grid">
        <div className="subject-info-card">
          <span>Семестар</span>
          <strong>{subject.semester || "—"}</strong>
        </div>

        <div className="subject-info-card">
          <span>ЕКТС кредити</span>
          <strong>{subject.ects ?? 0}</strong>
        </div>

        <div className="subject-info-card">
          <span>Академска година</span>
          <strong>{subject.year || "—"}</strong>
        </div>

        <div className="subject-info-card">
          <span>Задачи</span>
          <strong>{tasks.length}</strong>
        </div>
      </div>

      {subject.description && (
        <section className="details-panel">
          <h2>За предметот</h2>
          <p>{subject.description}</p>
        </section>
      )}

      <section className="details-panel">
        <div className="details-panel-heading">
          <div>
            <h2>Задачи и обврски</h2>
            <p>Сите задачи поврзани со овој предмет.</p>
          </div>

          <div className="details-actions">
            <Link to={`/tasks/new?subject=${id}`} className="primary-button">
              + Додај задача
            </Link>

            <span className="details-count">{tasks.length}</span>
          </div>
        </div>

        {tasks.length === 0 ? (
          <div className="details-empty">
            Сè уште нема додадени задачи за овој предмет.
          </div>
        ) : (
          <div className="details-list">
            {tasks.map((task) => (
              <div className="details-list-item" key={task._id}>
                <div className="details-item-icon task-icon">✓</div>
                <div className="details-item-content">
                  <strong>{task.title}</strong>
                  <span>
                    {getTypeLabel(task.type)} · Рок: {formatDate(task.deadline)}
                  </span>
                </div>
                <span className={`task-status status-${task.status}`}>
                  {getStatusLabel(task.status)}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="details-panel">
        <div className="details-panel-heading">
          <div>
            <h2>Материјали</h2>
            <p>Документи и ресурси за учење.</p>
          </div>

          <div className="details-actions">
            <Link
              to={`/materials/new?subject=${id}`}
              className="primary-button"
            >
              + Додај материјал
            </Link>

            <span className="details-count">{materials.length}</span>
          </div>
        </div>

        {materials.length === 0 ? (
          <div className="details-empty">
            Сè уште нема додадени материјали за овој предмет.
          </div>
        ) : (
          <div className="details-list">
            {materials.map((material) => (
              <div className="details-list-item" key={material._id}>
                <div className="details-item-icon material-icon">▤</div>
                <div className="details-item-content">
                  <strong>{material.title}</strong>
                  <span>
                    {material.type || "Материјал"}
                    {material.fileName && ` · ${material.fileName}`}
                  </span>
                </div>

                {material.url && (
                  <a
                    href={material.url}
                    target="_blank"
                    rel="noreferrer"
                    className="material-open-link"
                  >
                    Отвори
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default SubjectDetails;
