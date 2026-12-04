import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./auth.css";
import logo from "../assets/logo.png";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Veuillez renseigner votre adresse email et votre mot de passe.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_URL || "http://localhost:5000"}/api/auth/login`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: email.trim(), password }),
        }
      );
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || data.error || "Identifiants incorrects.");
      }

      if (data.token) {
        localStorage.setItem("token", data.token);
      }
      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Une erreur est survenue");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={handleSubmit} noValidate>
        <img className="auth-logo" src={logo} alt="ETAP" />
        <h1 className="auth-title">Connectez-vous à votre compte</h1>

        {error && <p className="auth-msg error">{error}</p>}

        <div className="auth-field">
          <label className="auth-label" htmlFor="email">Adresse email</label>
          <input
            id="email"
            className="auth-input"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="auth-field">
          <label className="auth-label" htmlFor="password">Mot de passe</label>
          <input
            id="password"
            className="auth-input"
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <Link className="auth-forgot" to="/forgot-password">
          Mot de passe oublié ?
        </Link>

        <button className="auth-btn" type="submit" disabled={loading}>
          {loading ? "Connexion..." : "Se Connecter"}
        </button>
      </form>
    </div>
  );
}