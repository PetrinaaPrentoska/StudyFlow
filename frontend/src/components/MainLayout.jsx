import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/Context";

function MainLayout() {
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const navigation = [
    { name: "Dashboard", path: "/dashboard", icon: "▦" },
    { name: "Предмети", path: "/subjects", icon: "📚" },
    { name: "Задачи", path: "/tasks", icon: "✓" },
    { name: "Материјали", path: "/materials", icon: "▤" },
    { name: "Библиотека", path: "/books", icon: "📖" },
    { name: "Пребарување", path: "/search", icon: "⌕" },
    { name: "Статистика", path: "/statistics", icon: "▥" },
    { name: "Мој профил", path: "/profile", icon: "○" },
  ];

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="auth-logo">S</div>
          <span>StudyFlow</span>
        </div>

        <div className="sidebar-label">ГЛАВНО МЕНИ</div>

        <nav className="sidebar-navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <span className="nav-icon">{item.icon}</span>
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {isAdmin && (
          <div className="sidebar-admin">
            <div className="sidebar-label">АДМИНИСТРАЦИЈА</div>
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                isActive ? "nav-item active" : "nav-item"
              }
            >
              <span className="nav-icon">⚙</span>
              <span>Admin Panel</span>
            </NavLink>
          </div>
        )}

        <div className="sidebar-bottom">
          <button onClick={handleLogout} className="logout-button">
            <span>↪</span>
            Одјави се
          </button>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="topbar-subtitle">STUDY ORGANIZER</span>
            <h2>StudyFlow</h2>
          </div>

          <div className="topbar-user">
            <div className="user-avatar">
              {user?.firstName?.charAt(0)?.toUpperCase() || "U"}
            </div>

            <div className="user-info">
              <strong>
                {user?.firstName} {user?.lastName}
              </strong>
              <span>{isAdmin ? "Администратор" : "Студент"}</span>
            </div>
          </div>
        </header>

        <div className="content-area">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default MainLayout;
