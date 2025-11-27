// src/components/LoginPage.js
import React, { useState, useEffect } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import { apiLogin } from "../api";
import { useAuth } from "../AuthContext";

const LoginPage = () => {
  const { handleLoginSuccess, isAuthenticated, role } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const location = useLocation();
  const navigate = useNavigate();

  // If already logged in, immediately send to respective dashboard
  useEffect(() => {
    if (isAuthenticated && role) {
      const target = role === "ADMIN" ? "/admin/dashboard" : "/user/dashboard";
      navigate(target, { replace: true });
    }
  }, [isAuthenticated, role, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      // backend returns: { token, role } where role is "user"/"admin" or similar
      const data = await apiLogin({ email, password });
      handleLoginSuccess(data.token, data.role);
    } catch (err) {
      setError(err.message || "Login failed");
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <h2 className="mb-4 text-center">Login</h2>

          {location.state?.from && (
            <div className="alert alert-info">
              Please login to access: {location.state.from.pathname}
            </div>
          )}

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <button className="btn btn-primary w-100" type="submit">
              Login
            </button>
          </form>

          <p className="mt-3 text-center">
            Don&apos;t have an account? <Link to="/signup">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
