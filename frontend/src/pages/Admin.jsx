import { useEffect, useState } from "react";
import api from "../services/api";

function Admin() {
  const [users, setUsers] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAdminData = async () => {
      try {
        setLoading(true);
        setError("");

        const [usersResponse, statisticsResponse] = await Promise.all([
          api.get("/admin/users"),
          api.get("/admin/statistics"),
        ]);

        setUsers(usersResponse.data.users || []);
        setStatistics(
          statisticsResponse.data.statistics || statisticsResponse.data,
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
            "Не може да се вчитаат администраторските податоци.",
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAdminData();
  }, []);

  const handleDeleteUser = async (id) => {
    const confirmed = window.confirm(
      "Дали си сигурен/сигурна дека сакаш да го избришеш овој корисник?",
    );

    if (!confirmed) return;

    try {
      await api.delete(`/admin/users/${id}`);

      setUsers((previousUsers) =>
        previousUsers.filter((user) => user._id !== id),
      );

      const statisticsResponse = await api.get("/admin/statistics");
      setStatistics(
        statisticsResponse.data.statistics || statisticsResponse.data,
      );
    } catch (err) {
      alert(err.response?.data?.message || "Корисникот не може да се избрише.");
    }
  };

  if (loading) {
    return (
      <div className="loading-message">
        Се вчитува администраторскиот панел...
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Admin Panel</h1>
          <p>Управување со корисници и преглед на системот.</p>
        </div>

        <span className="admin-badge">Администратор</span>
      </div>

      {error && <div className="dashboard-error">{error}</div>}

      <div className="dashboard-stats admin-stats">
        <div className="stat-card">
          <div className="stat-icon purple">👥</div>
          <div className="stat-info">
            <span>Вкупно корисници</span>
            <strong>{statistics?.totalUsers || 0}</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon blue">📚</div>
          <div className="stat-info">
            <span>Вкупно предмети</span>
            <strong>{statistics?.totalSubjects || 0}</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon green">✓</div>
          <div className="stat-info">
            <span>Вкупно задачи</span>
            <strong>{statistics?.totalTasks || 0}</strong>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon orange">▤</div>
          <div className="stat-info">
            <span>Вкупно материјали</span>
            <strong>{statistics?.totalMaterials || 0}</strong>
          </div>
        </div>
      </div>

      <div className="admin-users-card">
        <div className="admin-users-heading">
          <div>
            <h2>Корисници</h2>
            <p>Преглед и управување со регистрираните корисници.</p>
          </div>

          <span>{users.length} корисници</span>
        </div>

        {users.length === 0 ? (
          <div className="details-empty">Нема регистрирани корисници.</div>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Корисник</th>
                  <th>Email</th>
                  <th>Улога</th>
                  <th>Акција</th>
                </tr>
              </thead>

              <tbody>
                {users.map((item) => (
                  <tr key={item._id}>
                    <td>
                      <div className="admin-user-name">
                        <div className="admin-user-avatar">
                          {item.firstName?.charAt(0)?.toUpperCase()}
                        </div>

                        <strong>
                          {item.firstName} {item.lastName}
                        </strong>
                      </div>
                    </td>

                    <td>{item.email}</td>

                    <td>
                      <span className={`admin-role ${item.role}`}>
                        {item.role === "admin" ? "Администратор" : "Студент"}
                      </span>
                    </td>

                    <td>
                      <button
                        className="delete-button"
                        onClick={() => handleDeleteUser(item._id)}
                        disabled={item.role === "admin"}
                      >
                        Избриши
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default Admin;
