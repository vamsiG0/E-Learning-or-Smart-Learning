import React, { useEffect, useState } from "react";
import { useAuth } from "../AuthContext";
import { apiUpdateUser, apiGetCurrentUser } from "../api";

const UserProfilePage = () => {
  const { token, user, role } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    if (!token) return;
    apiGetCurrentUser(token)
      .then((u) =>
        setForm({ name: u.name, email: u.email, password: "" })
      )
      .catch((e) => console.error(e));
  }, [token]);

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");
    try {
      const body = { name: form.name, email: form.email };
      if (form.password) body.password = form.password;
      await apiUpdateUser(token, body);
      setMsg("Profile updated successfully");
    } catch (err) {
      setMsg("Update failed: " + err.message);
    }
  };

  return (
    <div className="container py-4">
      <h2>{role === "ADMIN" ? "Admin Profile" : "User Profile"}</h2>
      <p className="text-muted">Role: {role}</p>
      {msg && <div className="alert alert-info">{msg}</div>}
      <form onSubmit={handleSubmit} className="col-md-6 p-0">
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            name="name"
            className="form-control"
            value={form.name}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            name="email"
            type="email"
            className="form-control"
            value={form.email}
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label className="form-label">
            New Password (leave blank to keep)
          </label>
          <input
            name="password"
            type="password"
            className="form-control"
            value={form.password}
            onChange={handleChange}
          />
        </div>
        <button className="btn btn-primary">Save</button>
      </form>
    </div>
  );
};

export default UserProfilePage;
