import React from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../AuthContext";
import logo from "../assets/logo.png";

const Navbar = () => {
  const { isAuthenticated, role, handleLogout } = useAuth();

  // Smart Learning brand → redirect based on role
  const homeLink =
    !isAuthenticated
      ? "/"                // Guest → Landing page
      : role === "ADMIN"
      ? "/admin/dashboard" // Admin dashboard
      : "/user/dashboard"; // User dashboard

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        {/* LOGO + BRAND */}
        <Link className="navbar-brand d-flex align-items-center" to={homeLink}>
          <img
            src={logo}
            alt="Smart Learning Logo"
            style={{ width: "40px", height: "40px", marginRight: "10px" }}
          />
          <span style={{ fontSize: "1.3rem", fontWeight: "bold" }}>
            Smart Learning
          </span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div id="navbarNav" className="collapse navbar-collapse">

          {/* LEFT SIDE MENU */}
          <ul className="navbar-nav me-auto">

            {/* SHOW HOME ONLY FOR GUESTS */}
            {!isAuthenticated && (
              <li className="nav-item">
                <NavLink end to="/" className="nav-link">
                  Home
                </NavLink>
              </li>
            )}

            {/* USER MENU (NO HOME) */}
            {isAuthenticated && role === "USER" && (
              <>
                <li className="nav-item">
                  <NavLink to="/user/dashboard" className="nav-link">
                    Dashboard
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink to="/user/courses" className="nav-link">
                    Courses
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink to="/user/enrollments" className="nav-link">
                    Enrollments
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink to="/user/certificates" className="nav-link">
                    Certificates
                  </NavLink>
                </li>
              </>
            )}

            {/* ADMIN MENU (NO HOME) */}
            {isAuthenticated && role === "ADMIN" && (
              <>
                <li className="nav-item">
                  <NavLink to="/admin/dashboard" className="nav-link">
                    Reports
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink to="/admin/courses" className="nav-link">
                    Manage Courses
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink to="/admin/enrollments" className="nav-link">
                    Enrollments
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink to="/admin/certificates" className="nav-link">
                    Certificates
                  </NavLink>
                </li>
              </>
            )}
          </ul>

          {/* RIGHT SIDE */}
          <ul className="navbar-nav ms-auto">
            {isAuthenticated ? (
              <>
                <li className="nav-item">
                  <NavLink
                    to={role === "ADMIN" ? "/admin/profile" : "/user/profile"}
                    className="nav-link"
                  >
                    Profile
                  </NavLink>
                </li>

                <li className="nav-item">
                  <button
                    className="btn btn-outline-light ms-2"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink to="/login" className="nav-link">
                    Login
                  </NavLink>
                </li>

                <li className="nav-item">
                  <NavLink to="/signup" className="nav-link">
                    Signup
                  </NavLink>
                </li>
              </>
            )}
          </ul>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
