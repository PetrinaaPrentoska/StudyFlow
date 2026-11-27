import { Link, Navigate } from "react-router-dom";
import { useAuth } from "../context/Context";

function Home() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner"></div>
        <p>StudyFlow се вчитува...</p>
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="home-page">
      <header className="home-header">
        <Link to="/" className="home-logo">
          <span className="home-logo-icon">S</span>
          StudyFlow
        </Link>

        <nav className="home-navigation">
          <Link to="/login">Најава</Link>
          <Link to="/register" className="primary-button">
            Регистрирај се
          </Link>
        </nav>
      </header>

      <main className="home-hero">
        <div className="home-hero-content">
          <span className="home-label">STUDENT STUDY ORGANIZER</span>

          <h1>
            Организирај го учењето.
            <span> Постигни повеќе.</span>
          </h1>

          <p>
            StudyFlow ти помага да ги организираш предметите, задачите, роковите
            и материјалите на едно место.
          </p>

          <div className="home-actions">
            <Link to="/register" className="primary-button">
              Започни бесплатно
            </Link>

            <Link to="/login" className="secondary-button">
              Најави се
            </Link>
          </div>
        </div>

        <div className="home-preview">
          <div className="home-preview-card">
            <span>Твојот академски простор</span>
            <h2>StudyFlow</h2>

            <div className="home-preview-stats">
              <div>
                <strong>Предмети</strong>
                <span>Организирани</span>
              </div>

              <div>
                <strong>Задачи</strong>
                <span>Следени рокови</span>
              </div>

              <div>
                <strong>Материјали</strong>
                <span>На едно место</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="home-footer">
        © {new Date().getFullYear()} StudyFlow. Сите права се задржани.
      </footer>
    </div>
  );
}

export default Home;
