import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/Context";

function Login() {
  const navigate = useNavigate();
  const { login, loading } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Настана грешка при најавувањето. Обидете се повторно.",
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
          <h1>Добредојде назад!</h1>
          <p>Најави се на твојата сметка за да продолжиш.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Е-mail адреса</label>
            <input
              id="email"
              type="email"
              placeholder="example@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Лозинка</label>
            <input
              id="password"
              type="password"
              placeholder="Внеси ја твојата лозинка"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <div className="auth-error">{error}</div>}

          <button
            type="submit"
            className="primary-button auth-submit"
            disabled={loading}
          >
            {loading ? "Се најавувате..." : "Најави се"}
          </button>
        </form>

        <div className="auth-footer">
          Немаш профил?
          <Link to="/register"> Креирај сметка</Link>
        </div>
      </div>
    </div>
  );
}

export default Login;
