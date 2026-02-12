import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerRequest } from "../api/api";
import Header from "../components/Header";
import "../App.css";

export default function RegisterPage() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      await registerRequest(username, password);
      setSuccess("Account created! Redirecting to login...");

      setTimeout(() => navigate("/"), 1500);
    } catch {
      setError("Username already exists or invalid input");
    }
  }

  return (
    <>
      <Header />

      <div className="page-center">
        <div className="auth-card">
          <h2 className="auth-title">Create Account</h2>

          <form className="auth-form" onSubmit={handleSubmit}>
            <input
              className="auth-input"
              placeholder="Username (email)"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <input
              className="auth-input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="auth-btn" type="submit">
              Register
            </button>
          </form>

          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}

          <p className="auth-footer">
            Already have an account? <Link to="/">Login</Link>
          </p>
        </div>
      </div>
    </>
  );
}
