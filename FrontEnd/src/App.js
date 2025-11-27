import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import LandingPage from "./components/LandingPage";
import LoginPage from "./components/LoginPage";
import SignupPage from "./components/SignupPage";

import UserDashboard from "./components/UserDashboard";
import CoursesPage from "./components/CoursesPage";
import CourseDetailsPage from "./components/CourseDetailsPage";
import UserEnrollmentsPage from "./components/UserEnrollmentsPage";
import UserCertificatesPage from "./components/UserCertificatesPage";
import UserProfilePage from "./components/UserProfilePage";

import AdminDashboard from "./components/AdminDashboard";
import AdminCoursesPage from "./components/AdminCoursesPage";
import AdminEnrollmentsPage from "./components/AdminEnrollmentsPage";
import AdminCertificatesPage from "./components/AdminCertificatesPage";
import AdminProfilePage from "./components/AdminProfilePage";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />
      <main className="flex-fill">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* USER PROTECTED ROUTES */}
          <Route
            path="/user/dashboard"
            element={
              <ProtectedRoute allowedRoles={["USER"]}>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/courses"
            element={
              <ProtectedRoute allowedRoles={["USER"]}>
                <CoursesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/courses/:id"
            element={
              <ProtectedRoute allowedRoles={["USER"]}>
                <CourseDetailsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/enrollments"
            element={
              <ProtectedRoute allowedRoles={["USER"]}>
                <UserEnrollmentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/certificates"
            element={
              <ProtectedRoute allowedRoles={["USER"]}>
                <UserCertificatesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/profile"
            element={
              <ProtectedRoute allowedRoles={["USER", "ADMIN"]}>
                <UserProfilePage />
              </ProtectedRoute>
            }
          />

          {/* ADMIN PROTECTED ROUTES */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/courses"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminCoursesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/enrollments"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminEnrollmentsPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/certificates"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminCertificatesPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/profile"
            element={
              <ProtectedRoute allowedRoles={["ADMIN"]}>
                <AdminProfilePage />
              </ProtectedRoute>
            }
          />

          {/* fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
