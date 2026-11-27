import { useAuth } from "../context/Context";

function Profile() {
  const { user, logout } = useAuth();

  const initials =
    `${user?.firstName?.charAt(0) || ""}${user?.lastName?.charAt(0) || ""}`.toUpperCase();

  return (
    <div className="page-container">
      <div className="page-heading">
        <div>
          <h1>Мој профил</h1>
          <p>Преглед на твоите лични податоци и информации за сметката.</p>
        </div>
      </div>

      <div className="profile-layout">
        <div className="profile-main-card">
          <div className="profile-cover"></div>

          <div className="profile-main-content">
            <div className="profile-avatar">{initials || "U"}</div>

            <h2>
              {user?.firstName} {user?.lastName}
            </h2>

            <span className="profile-role">
              {user?.role === "admin" ? "Администратор" : "Студент"}
            </span>

            <p className="profile-description">
              Добредојде во твојот StudyFlow профил.
            </p>
          </div>
        </div>

        <div className="profile-details-card">
          <div className="profile-section-heading">
            <h2>Информации за сметката</h2>
            <span>Лични податоци</span>
          </div>

          <div className="profile-detail-row">
            <div className="profile-detail-icon">👤</div>
            <div>
              <span>Име</span>
              <strong>{user?.firstName || "—"}</strong>
            </div>
          </div>

          <div className="profile-detail-row">
            <div className="profile-detail-icon">👤</div>
            <div>
              <span>Презиме</span>
              <strong>{user?.lastName || "—"}</strong>
            </div>
          </div>

          <div className="profile-detail-row">
            <div className="profile-detail-icon">✉</div>
            <div>
              <span>Email адреса</span>
              <strong>{user?.email || "—"}</strong>
            </div>
          </div>

          <div className="profile-detail-row">
            <div className="profile-detail-icon">⚙</div>
            <div>
              <span>Улога</span>
              <strong>
                {user?.role === "admin" ? "Администратор" : "Студент"}
              </strong>
            </div>
          </div>
        </div>

        <div className="profile-security-card">
          <div>
            <h2>Безбедност на сметката</h2>
            <p>
              Одјави се кога ќе завршиш со користење на StudyFlow, особено ако
              користиш заеднички компјутер.
            </p>
          </div>

          <button className="secondary-button" onClick={logout}>
            Одјави се
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
