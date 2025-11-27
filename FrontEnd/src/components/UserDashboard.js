import React, { useEffect, useState } from "react";
import { useAuth } from "../AuthContext";
import { apiGetEnrollmentsByUser } from "../api";
import "../styles/UserDashboard.css"; // <-- IMPORTANT

const UserDashboard = () => {
  const { user, token } = useAuth();
  const [enrollments, setEnrollments] = useState([]);

  useEffect(() => {
    if (!user) return;
    apiGetEnrollmentsByUser(token, user.id)
      .then((data) => setEnrollments(data))
      .catch((err) => console.error(err));
  }, [user, token]);

  return (
    <div className="container py-4 dashboard-container">
      <h2 className="mb-3 welcome-title">Welcome, {user?.name}</h2>
      <p className="text-muted dashboard-subtitle">
        Track your learning progress, enrollments and certificates.
      </p>

      <h4 className="mt-4 mb-3 section-title">Your Enrolled Courses</h4>

      {enrollments.length === 0 && (
        <p className="no-enrollments">You have no enrollments yet.</p>
      )}

      {enrollments.length > 0 && (
        <div className="dashboard-grid">
          {enrollments.map((e) => (
            <div key={e.enrollmentId} className="card dashboard-card shadow-sm">
              <div className="card-body">
                <h5 className="card-title course-title">{e.courseTitle}</h5>

                <p className="card-text">
                  <strong>Status:</strong> {e.courseCompletionStatus}
                </p>

                <p className="card-text">
                  <strong>Enrolled At:</strong>{" "}
                  {e.enrolledAt?.toString().substring(0, 19)}
                </p>

                {e.completionDate && (
                  <p className="card-text">
                    <strong>Completed At:</strong>{" "}
                    {e.completionDate.toString().substring(0, 19)}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
