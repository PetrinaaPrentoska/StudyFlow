import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Tasks() {
  const navigate = useNavigate();

  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [sortBy, setSortBy] = useState("deadline-asc");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/tasks");
      const data = response.data.tasks || response.data;

      setTasks(data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Не може да се вчитаат задачите.",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      await api.put(`/tasks/${taskId}`, {
        status: newStatus,
      });

      setTasks((previous) =>
        previous.map((task) =>
          task._id === taskId ? { ...task, status: newStatus } : task,
        ),
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Не може да се промени статусот на задачата.",
      );
    }
  };

  const handleDelete = async (taskId) => {
    const confirmed = window.confirm(
      "Дали сте сигурни дека сакате да ја избришете оваа задача?",
    );

    if (!confirmed) return;

    try {
      await api.delete(`/tasks/${taskId}`);

      setTasks((previous) => previous.filter((task) => task._id !== taskId));
    } catch (err) {
      setError(
        err.response?.data?.message || "Не може да се избрише задачата.",
      );
    }
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("mk-MK", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const statusLabels = {
    pending: "На чекање",
    "in-progress": "Во тек",
    completed: "Завршена",
  };

  const priorityLabels = {
    low: "Низок",
    medium: "Среден",
    high: "Висок",
  };

  // Филтрирање на задачите
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "all" || task.status === statusFilter;

    const taskSubjectId = task.subject?._id || task.subject;

    const matchesSubject =
      subjectFilter === "all" || taskSubjectId === subjectFilter;

    const matchesPriority =
      priorityFilter === "all" || task.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesSubject && matchesPriority;
  });

  // Сортирање на задачите
  const sortedTasks = [...filteredTasks].sort((a, b) => {
    switch (sortBy) {
      case "deadline-desc":
        return new Date(b.deadline) - new Date(a.deadline);

      case "title-asc":
        return a.title.localeCompare(b.title);

      case "title-desc":
        return b.title.localeCompare(a.title);

      default:
        return new Date(a.deadline) - new Date(b.deadline);
    }
  });

  // Уникатни предмети за филтерот
  const uniqueSubjects = [
    ...new Map(
      tasks
        .filter((task) => task.subject?._id || task.subject)
        .map((task) => {
          const subjectId = task.subject?._id || task.subject;

          const subjectName = task.subject?.name || "Предмет";

          return [subjectId, { id: subjectId, name: subjectName }];
        }),
    ).values(),
  ];

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Мои задачи</h1>
          <p>Следи ги обврските, роковите и напредокот.</p>
        </div>

        <Link to="/tasks/new" className="primary-button">
          + Додади задача
        </Link>
      </div>

      {/* Филтри и пребарување */}
      <div className="tasks-toolbar">
        <input
          type="text"
          placeholder="Пребарај задача..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">Сите статуси</option>
          <option value="pending">На чекање</option>
          <option value="in-progress">Во тек</option>
          <option value="completed">Завршени</option>
        </select>

        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
        >
          <option value="all">Сите предмети</option>

          {uniqueSubjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.name}
            </option>
          ))}
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
        >
          <option value="all">Сите приоритети</option>
          <option value="low">Низок приоритет</option>
          <option value="medium">Среден приоритет</option>
          <option value="high">Висок приоритет</option>
        </select>

        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="deadline-asc">Најблиски рокови</option>

          <option value="deadline-desc">Најдалечни рокови</option>

          <option value="title-asc">Име (A–Z)</option>

          <option value="title-desc">Име (Z–A)</option>
        </select>
      </div>

      {/* Број на резултати */}
      <div className="tasks-results-info">
        Прикажани се <strong>{sortedTasks.length}</strong> од{" "}
        <strong>{tasks.length}</strong> задачи
      </div>

      {error && <div className="dashboard-error">{error}</div>}

      {loading ? (
        <div className="loading-message">Се вчитуваат задачите...</div>
      ) : sortedTasks.length === 0 ? (
        <div className="details-empty tasks-empty">
          <div className="tasks-empty-icon">✓</div>

          <h3>
            {tasks.length === 0
              ? "Сè уште немаш задачи"
              : "Нема пронајдени задачи"}
          </h3>

          <p>
            {tasks.length === 0
              ? "Додај ја твојата прва задача и започни со организирање на обврските."
              : "Обиди се со други филтри или промени го зборот за пребарување."}
          </p>

          {tasks.length === 0 && (
            <Link to="/tasks/new" className="primary-button">
              + Додади задача
            </Link>
          )}
        </div>
      ) : (
        <div className="tasks-table-wrapper">
          <table className="tasks-table">
            <thead>
              <tr>
                <th>Задача</th>
                <th>Предмет</th>
                <th>Рок</th>
                <th>Приоритет</th>
                <th>Статус</th>
                <th>Акции</th>
              </tr>
            </thead>

            <tbody>
              {sortedTasks.map((task) => (
                <tr key={task._id}>
                  <td>
                    <strong>{task.title}</strong>

                    {task.description && <small>{task.description}</small>}
                  </td>

                  <td>{task.subject?.name || "—"}</td>

                  <td>{formatDate(task.deadline)}</td>

                  <td>
                    <span className={`priority priority-${task.priority}`}>
                      {priorityLabels[task.priority] || task.priority}
                    </span>
                  </td>

                  <td>
                    <select
                      className={`status-select status-${task.status}`}
                      value={task.status}
                      onChange={(e) =>
                        handleStatusChange(task._id, e.target.value)
                      }
                    >
                      <option value="pending">На чекање</option>

                      <option value="in-progress">Во тек</option>

                      <option value="completed">Завршена</option>
                    </select>
                  </td>

                  <td>
                    <button
                      className="delete-task-button"
                      onClick={() => handleDelete(task._id)}
                      title="Избриши задача"
                    >
                      ×
                    </button>

                    <button
                      className="secondary-button"
                      onClick={() => navigate(`/tasks/${task._id}/edit`)}
                    >
                      Уреди
                    </button>

                    <button
                      className="secondary-button"
                      onClick={() => navigate(`/tasks/${task._id}/comments`)}
                    >
                      Коментари
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default Tasks;
