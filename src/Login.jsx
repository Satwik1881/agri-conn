import React, { useState } from "react";
import { useAuth } from "./AuthContext";
import { useNavigate, useLocation } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // fallback page if no "from" was passed
  const from = (location.state && location.state.from) || "/dashboard";

  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");

  const submit = (e) => {
    e.preventDefault();

    // your existing login format
    const res = login({ usernameOrEmail, password });

    // if login failed -> show error
    if (!res || res.ok === false) {
      return setErr(res?.message || "Invalid username or password");
    }

    // SUCCESS → redirect based on role
    const user = res.user;

    if (!user || !user.role) {
      // fallback to the original behavior
      return navigate(from, { replace: true });
    }

    switch (user.role) {
      case "Admin":
        return navigate("/admin", { replace: true });

      case "Financial Advisor":
        return navigate("/advisor", { replace: true });

      case "Data Analyst":
        return navigate("/analyst", { replace: true });

      // default → Investor
      default:
        return navigate("/dashboard", { replace: true });
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h2>Login</h2>

        {err && <div className="auth-error">{err}</div>}

        <form onSubmit={submit}>
          <label>
            Username or Email
            <input
              value={usernameOrEmail}
              onChange={(e) => setUsernameOrEmail(e.target.value)}
            />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          <div style={{ display:"flex", gap:8, alignItems:"center", marginTop:10 }}>
            <button type="submit" className="btn-small">Login</button>
            <button
              type="button"
              className="btn-small outline"
              onClick={() => navigate("/register")}
            >
              Register
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}