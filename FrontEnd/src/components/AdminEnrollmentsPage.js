import React, { useEffect, useState } from "react";
import {
  apiGetAllEnrollments,
  apiGetAllCourses,
} from "../api";
import { useAuth } from "../AuthContext";

const PAGE_SIZE = 5;

const AdminEnrollmentsPage = () => {
  const { token } = useAuth();

  const [enrollments, setEnrollments] = useState([]);
  const [courses, setCourses] = useState([]);

  const [userIdFilter, setUserIdFilter] = useState("");
  const [courseIdFilter, setCourseIdFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [titleFilter, setTitleFilter] = useState("");

  const [page, setPage] = useState(1);

  // Load courses for title mapping
  useEffect(() => {
    apiGetAllCourses().then(setCourses).catch(() => {});
  }, []);

  // Auto-refresh enrollments
  useEffect(() => {
    const load = async () => {
      const data = await apiGetAllEnrollments(token);
      setEnrollments(data);
    };

    load();
    const interval = setInterval(load, 5000);
    return () => clearInterval(interval);
  }, [token]);

  const getCourseTitle = (id) =>
    courses.find((c) => c.id === id)?.title || "";

  // FILTER LOGIC
  let filtered = enrollments;

  if (userIdFilter.trim())
    filtered = filtered.filter((e) => e.userId == userIdFilter.trim());

  if (courseIdFilter.trim())
    filtered = filtered.filter((e) => e.courseId == courseIdFilter.trim());

  if (statusFilter.trim())
    filtered = filtered.filter(
      (e) => e.courseCompletionStatus === statusFilter
    );

  filtered = filtered.filter((e) =>
    getCourseTitle(e.courseId)
      .toLowerCase()
      .includes(titleFilter.toLowerCase())
  );

  filtered = filtered.filter((e) =>
    courses.some((c) => c.id === e.courseId)
  );

  // PAGINATION
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  const paginated = filtered.slice(
    (page - 1) * PAGE_SIZE,
    page * PAGE_SIZE
  );

  return (
    <div className="container py-4">
      <h2>Admin Enrollments</h2>

      <div className="row g-3 mt-3 mb-3">

        <div className="col-md-3">
          <label className="form-label">Search by User ID</label>
          <input
            className="form-control"
            value={userIdFilter}
            onChange={(e) => setUserIdFilter(e.target.value)}
            placeholder="User ID..."
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">Search by Course ID</label>
          <input
            className="form-control"
            value={courseIdFilter}
            onChange={(e) => setCourseIdFilter(e.target.value)}
            placeholder="Course ID..."
          />
        </div>

        <div className="col-md-3">
          <label className="form-label">Status</label>
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">Select</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="COMPLETED">Completed</option>
          </select>
        </div>

        <div className="col-md-3">
          <label className="form-label">Search by Course Title</label>
          <input
            className="form-control"
            value={titleFilter}
            onChange={(e) => setTitleFilter(e.target.value)}
            placeholder="Course title..."
          />
        </div>
      </div>

      {/* TABLE */}
      <table className="table table-striped">
        <thead>
          <tr>
            <th>Enrollment ID</th>
            <th>User ID</th>
            <th>Course ID</th>
            <th>Course Title</th>
            <th>Status</th>
            <th>Enrolled At</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((e) => (
            <tr key={e.enrollmentId}>
              <td>{e.enrollmentId}</td>
              <td>{e.userId}</td>
              <td>{e.courseId}</td>
              <td>{getCourseTitle(e.courseId)}</td>
              <td>{e.courseCompletionStatus}</td>
              <td>{e.enrolledAt?.substring(0, 19)}</td>
            </tr>
          ))}

          {paginated.length === 0 && (
            <tr>
              <td colSpan="6">No enrollments found.</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* PAGINATION */}
      {filtered.length > 0 && (
        <div className="d-flex justify-content-between mt-3">
          <button
            className="btn btn-outline-primary"
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
          >
            Previous
          </button>

          <span>
            Page {page} / {totalPages}
          </span>

          <button
            className="btn btn-outline-primary"
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminEnrollmentsPage;
