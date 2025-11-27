import React, { useEffect, useState } from "react";
import { useAuth } from "../AuthContext";
import {
  apiGetEnrollmentsByUser,
  apiUnenroll,
  apiUpdateEnrollmentStatus,
} from "../api";

const UserEnrollmentsPage = () => {
  const { user, token } = useAuth();

  const [enrollments, setEnrollments] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");

  // Load enrollments for logged-in user
  const load = () => {
    if (!user) return;
    apiGetEnrollmentsByUser(token, user.id)
      .then(setEnrollments)
      .catch(console.error);
  };

  useEffect(load, [user, token]);

  // ===========================
  // Unenroll Handler
  // ===========================
  const handleUnenroll = async (id) => {
    if (!window.confirm("Unenroll from this course?")) return;

    await apiUnenroll(token, id);

    // Remove from UI instantly
    setEnrollments((prev) => prev.filter((e) => e.enrollmentId !== id));
  };

  // ===========================
  // Mark Completed Handler
  // ===========================
  const handleMarkCompleted = async (id) => {
    await apiUpdateEnrollmentStatus(token, user.id, id, "COMPLETED");

    // Update UI instantly
    setEnrollments((prev) =>
      prev.map((e) =>
        e.enrollmentId === id
          ? {
              ...e,
              courseCompletionStatus: "COMPLETED",
              completionDate: new Date().toISOString(),
            }
          : e
      )
    );
  };

  // ===========================
  // Filter Logic
  // ===========================
  const filtered = enrollments.filter((e) => {
    const matchTitle = e.courseTitle
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchStatus = statusFilter
      ? e.courseCompletionStatus === statusFilter
      : true;

    return matchTitle && matchStatus;
  });

  return (
    <div className="container py-4">
      <h2>My Enrollments</h2>

      {/* ------------------ Filters ------------------ */}
      <div className="row mb-3">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Filter by course title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="col-md-3">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Status</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>
      </div>

      {/* ------------------ Table ------------------ */}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Enrollment ID</th>
            <th>Course</th>
            <th>Status</th>
            <th>Enrolled At</th>
            <th>Completion</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((e) => (
            <tr key={e.enrollmentId}>
              <td>{e.enrollmentId}</td>
              <td>{e.courseTitle}</td>
              <td>{e.courseCompletionStatus}</td>
              <td>{e.enrolledAt?.toString().substring(0, 19)}</td>
              <td>{e.completionDate?.toString().substring(0, 19) || "-"}</td>

              <td>
                {e.courseCompletionStatus !== "COMPLETED" ? (
                  <>
                    <button
                      className="btn btn-sm btn-outline-danger me-2"
                      onClick={() => handleUnenroll(e.enrollmentId)}
                    >
                      Unenroll
                    </button>

                    <button
                      className="btn btn-sm btn-outline-success"
                      onClick={() => handleMarkCompleted(e.enrollmentId)}
                    >
                      Mark Completed
                    </button>
                  </>
                ) : (
                  <span className="text-success fw-bold">Completed</span>
                )}
              </td>
            </tr>
          ))}

          {filtered.length === 0 && (
            <tr>
              <td colSpan="6" className="text-center text-muted">
                No enrollments match filters.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UserEnrollmentsPage;
