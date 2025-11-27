import React, { useEffect, useState } from "react";
import { apiGetAllCertificates } from "../api";
import { useAuth } from "../AuthContext";

const AdminCertificatesPage = () => {
  const { token } = useAuth();
  const [certs, setCerts] = useState([]);

  // Filters
  const [nameFilter, setNameFilter] = useState("");
  const [certificateIdFilter, setCertificateIdFilter] = useState("");
  const [userIdFilter, setUserIdFilter] = useState("");
  const [enrollmentIdFilter, setEnrollmentIdFilter] = useState("");
  const [titleFilter, setTitleFilter] = useState("");

  // Pagination size = 10
  const [page, setPage] = useState(1);
  const pageSize = 10;

  useEffect(() => {
    apiGetAllCertificates(token)
      .then((data) => {
        const unique = removeDuplicates(data);
        setCerts(unique);
      })
      .catch((e) => console.error(e));
  }, [token]);

  // Remove duplicates by userId + courseId
  const removeDuplicates = (arr) => {
    const map = new Map();
    arr.forEach((c) => {
      const key = `${c.userId}_${c.courseId}`;
      if (!map.has(key)) {
        map.set(key, c);
      }
    });
    return Array.from(map.values());
  };

  // Filtering logic
  const filtered = certs.filter((c) => {
    return (
      (!nameFilter ||
        c.userName?.toLowerCase().includes(nameFilter.toLowerCase())) &&
      (!certificateIdFilter ||
        c.certificateId?.toString() === certificateIdFilter) &&
      (!userIdFilter || c.userId?.toString() === userIdFilter) &&
      (!enrollmentIdFilter ||
        c.enrollmentId?.toString() === enrollmentIdFilter) &&
      (!titleFilter ||
        c.courseTitle?.toLowerCase().includes(titleFilter.toLowerCase()))
    );
  });

  // Pagination
  const start = (page - 1) * pageSize;
  const paginated = filtered.slice(start, start + pageSize);
  const totalPages = Math.ceil(filtered.length / pageSize);

  return (
    <div className="container py-4">
      <h2>All Certificates</h2>

      <div className="row mb-3">
        <div className="col-md-4 mb-2">
          <input
            className="form-control"
            placeholder="Filter by name..."
            value={nameFilter}
            onChange={(e) => setNameFilter(e.target.value)}
          />
        </div>

        <div className="col-md-4 mb-2">
          <input
            className="form-control"
            placeholder="Filter by certificate ID..."
            value={certificateIdFilter}
            onChange={(e) => setCertificateIdFilter(e.target.value)}
          />
        </div>

        <div className="col-md-4 mb-2">
          <input
            className="form-control"
            placeholder="Filter by user ID..."
            value={userIdFilter}
            onChange={(e) => setUserIdFilter(e.target.value)}
          />
        </div>

        <div className="col-md-4 mb-2">
          <input
            className="form-control"
            placeholder="Filter by enrollment ID..."
            value={enrollmentIdFilter}
            onChange={(e) => setEnrollmentIdFilter(e.target.value)}
          />
        </div>

        <div className="col-md-4 mb-2">
          <input
            className="form-control"
            placeholder="Filter by course title..."
            value={titleFilter}
            onChange={(e) => setTitleFilter(e.target.value)}
          />
        </div>
      </div>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Certificate ID</th>
            <th>User ID</th>
            <th>Enrollment ID</th>
            <th>Course Title</th>
            <th>Name</th>
            <th>Issued At</th>
          </tr>
        </thead>

        <tbody>
          {paginated.map((c) => (
            <tr key={c.certificateId}>
              <td>{c.certificateId}</td>
              <td>{c.userId}</td>
              <td>{c.enrollmentId}</td>
              <td>{c.courseTitle}</td>
              <td>{c.userName}</td>
              <td>{c.issuedAt?.toString().substring(0, 19)}</td>
            </tr>
          ))}

          {paginated.length === 0 && (
            <tr>
              <td colSpan="6">No certificates found.</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Pagination Controls */}
      <div className="d-flex justify-content-center gap-2 mt-3">
        <button
          className="btn btn-secondary"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={`btn ${page === i + 1 ? "btn-primary" : "btn-light"}`}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          className="btn btn-secondary"
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AdminCertificatesPage;
