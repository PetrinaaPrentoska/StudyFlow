import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/Context";

function Register() {
  const navigate = useNavigate();
  const { register, loading } = useAuth();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await register(formData);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Настана грешка при регистрацијата. Обидете се повторно.",
      );
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-brand">
          <div className="auth-logo">S</div>
          <span>StudyFlow</span>
        </div>

        <div className="auth-heading">
          <h1>Креирај профил</h1>
          <p>Започни да го организираш твоето учење на едно место.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="firstName">Име</label>
            <input
              id="firstName"
              name="firstName"
              type="text"
              placeholder="Твоето име"
              value={formData.firstName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastName">Презиме</label>
            <input
              id="lastName"
              name="lastName"
              type="text"
              placeholder="Твоето презиме"
              value={formData.lastName}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="registerEmail">Е-mail адреса</label>
            <input
              id="registerEmail"
              name="email"
              type="email"
              placeholder="example@email.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="registerPassword">Лозинка</label>
            <input
              id="registerPassword"
              name="password"
              type="password"
              placeholder="Минимум 6 карактери"
              value={formData.password}
              onChange={handleChange}
              minLength={6}
              required
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button
            type="submit"
            className="primary-button auth-submit"
            disabled={loading}
          >
            {loading ? "Се креира профил..." : "Креирај профил"}
          </button>
        </form>

        <div className="auth-footer">
          Веќе имаш профил?
          <Link to="/login"> Најави се</Link>
        </div>
      </div>
    </div>
  );
}

export default Register;
