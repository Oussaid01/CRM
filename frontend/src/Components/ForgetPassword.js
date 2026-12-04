import { useState } from "react";
import { Link } from "react-router-dom";
import "./auth.css";
import logo from "../assets/logo.png";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Veuillez renseigner votre adresse email.");
      return;
    }

    setLoading(true);

    try {
      // TODO: replace with your API call
      // const res = await fetch("/api/auth/forgot-password", {
      //   method: "POST",
      //   headers: { "Content-Type": "application/json" },
      //   body: JSON.stringify({ email }),
      // });
      // if (!res.ok) throw new Error("Adresse email introuvable");

      setSuccess("Un lien de réinitialisation a été envoyé à votre adresse email.");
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
        <h1 className="auth-title">Réinitialiser le mot de passe</h1>

        {error && <p className="auth-msg error">{error}</p>}
        {success && <p className="auth-msg success">{success}</p>}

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

        <p className="auth-hint">
          Veuillez saisir l'adresse électronique avec laquelle vous vous êtes inscrit(e).
        </p>

        <button className="auth-btn" type="submit" disabled={loading}>
          {loading ? "Envoi..." : "Réinitialiser le mot de passe"}
        </button>

        <Link className="auth-back" to="/login">Retour à la connexion</Link>
      </form>
    </div>
  );
}