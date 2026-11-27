import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function Dashboard() {
  const [statistics, setStatistics] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const [statisticsResponse, tasksResponse] = await Promise.all([
          api.get("/statistics"),
          api.get("/tasks"),
        ]);

        setStatistics(statisticsResponse.data);
        setTasks(tasksResponse.data.tasks || tasksResponse.data);
      } catch (err) {
        setError("Не може да се вчитаат податоците за Dashboard.");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  if (loading) {
    return <div className="dashboard-loading">Се вчитува Dashboard...</div>;
  }

  const completed = statistics?.completedTasks || 0;
  const total = statistics?.totalTasks || 0;
  const completionRate = statistics?.completionRate || 0;

  return (
    <div className="page-container dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Преглед на твоите студиски активности и обврски.</p>
        </div>

        <Link to="/subjects" className="primary-button">
          + Додади предмет
        </Link>
      </div>

      {error && <div className="dashboard-error">{error}</div>}

      <div className="dashboard-stats">
        <div className="dashboard-stat-card">
          <div className="stat-icon subjects-icon">📚</div>
          <div className="stat-label">Вкупно предмети</div>
          <div className="stat-value">{statistics?.totalSubjects || 0}</div>
          <span className="stat-description">Твои предмети</span>
        </div>

        <div className="dashboard-stat-card">
          <div className="stat-icon tasks-icon">✓</div>
          <div className="stat-label">Вкупно задачи</div>
          <div className="stat-value">{total}</div>
          <span className="stat-description">Сите обврски</span>
        </div>

        <div className="dashboard-stat-card">
          <div className="stat-icon completed-icon">✔</div>
          <div className="stat-label">Завршени задачи</div>
          <div className="stat-value">{completed}</div>
          <span className="stat-description">Успешно завршени</span>
        </div>

        <div className="dashboard-stat-card">
          <div className="stat-icon materials-icon">▤</div>
          <div className="stat-label">Материјали</div>
          <div className="stat-value">{statistics?.totalMaterials || 0}</div>
          <span className="stat-description">Зачувани ресурси</span>
        </div>
      </div>

      <div className="dashboard-grid">
        <section className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h2>Мој напредок</h2>
              <p>Преглед на завршените задачи</p>
            </div>
          </div>

          <div className="progress-section">
            <div
              className="progress-circle"
              style={{
                "--progress": `${completionRate}%`,
              }}
            >
              <div className="progress-circle-inner">
                <strong>{completionRate}%</strong>
                <span>Завршено</span>
              </div>
            </div>

            <div className="progress-details">
              <div>
                <span className="progress-dot completed-dot"></span>
                Завршени
                <strong>{completed}</strong>
              </div>

              <div>
                <span className="progress-dot pending-dot"></span>
                Во тек
                <strong>{statistics?.inProgressTasks || 0}</strong>
              </div>

              <div>
                <span className="progress-dot remaining-dot"></span>
                На чекање
                <strong>{statistics?.pendingTasks || 0}</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="dashboard-panel">
          <div className="panel-heading">
            <div>
              <h2>Претстојни задачи</h2>
              <p>Твоите студиски обврски</p>
            </div>

            <Link to="/tasks" className="panel-link">
              Сите задачи →
            </Link>
          </div>

          <div className="upcoming-tasks">
            {tasks.length === 0 ? (
              <p className="empty-message">Сè уште немаш задачи.</p>
            ) : (
              tasks.slice(0, 5).map((task) => (
                <div className="upcoming-task" key={task._id}>
                  <div className="task-indicator"></div>

                  <div className="upcoming-task-info">
                    <strong>{task.title}</strong>
                    <span>{task.subject?.name || "Без предмет"}</span>
                  </div>

                  <span className={`task-status ${task.status}`}>
                    {task.status === "completed"
                      ? "Завршена"
                      : task.status === "in-progress"
                        ? "Во тек"
                        : "На чекање"}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Dashboard;
