// src/pages/UserCertificatesPage.js
import React, { useEffect, useState } from "react";
import { useAuth } from "../AuthContext";
import { apiGetCertificatesByUser } from "../api";
import jsPDF from "jspdf";
import logo from "../assets/logo.png"; // Still used ONLY inside PDF

const UserCertificatesPage = () => {
  const { user, token } = useAuth();

  const [rawCerts, setRawCerts] = useState([]);
  const [certs, setCerts] = useState([]);
  const [selectedCert, setSelectedCert] = useState(null);

  // Filters
  const [courseFilter, setCourseFilter] = useState("");
  const [certificateIdFilter, setCertificateIdFilter] = useState("");
  const [issuedDateFilter, setIssuedDateFilter] = useState("");
  const [enrollmentIdFilter, setEnrollmentIdFilter] = useState("");

  // Pagination
  const [page, setPage] = useState(1);
  const pageSize = 5;

  useEffect(() => {
    if (!user) return;

    apiGetCertificatesByUser(token, user.id)
      .then((data) => {
        const unique = dedupeByCourse(Array.isArray(data) ? data : []);
        setRawCerts(data);
        setCerts(unique);
        setPage(1);
      })
      .catch(() => setCerts([]));
  }, [user, token]);

  // Deduplicate certificates by course (keep earliest)
  const dedupeByCourse = (arr) => {
    const map = new Map();
    arr.forEach((c) => {
      const key = c.courseId;
      if (!map.has(key)) map.set(key, c);
      else {
        const existing = map.get(key);
        if (new Date(c.issuedAt) < new Date(existing.issuedAt)) {
          map.set(key, c);
        }
      }
    });
    return [...map.values()];
  };

  const parseDate = (value) => {
    try {
      return new Date(value);
    } catch {
      return null;
    }
  };

  // Apply filters
  const filtered = certs.filter((c) => {
    const courseOk = courseFilter
      ? c.courseTitle?.toLowerCase().includes(courseFilter.toLowerCase())
      : true;

    const certIdOk = certificateIdFilter
      ? c.certificateId?.toString() === certificateIdFilter
      : true;

    const enrollOk = enrollmentIdFilter
      ? c.enrollmentId?.toString() === enrollmentIdFilter
      : true;

    const issuedOk = issuedDateFilter
      ? c.issuedAt?.startsWith(issuedDateFilter)
      : true;

    return courseOk && certIdOk && enrollOk && issuedOk;
  });

  // Pagination logic
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const formatDate = (value) =>
    typeof value === "string" ? value.substring(0, 19) : new Date(value).toISOString().substring(0, 19);

  // PDF Generation
  const handleDownloadPdf = (cert) => {
    const pdf = new jsPDF({ unit: "pt", format: "a4" });

    try {
      pdf.addImage(logo, "PNG", 220, 30, 150, 150);
    } catch {}

    pdf.setFontSize(22);
    pdf.text("SMART LEARNING", 297.5, 220, { align: "center" });

    pdf.setFontSize(18);
    pdf.text("Certificate of Completion", 297.5, 260, { align: "center" });

    pdf.setFontSize(12);
    pdf.text("This is to certify that", 297.5, 300, { align: "center" });

    pdf.setFontSize(16);
    pdf.text(cert.userName || "User", 297.5, 330, { align: "center" });

    pdf.text("has successfully completed", 297.5, 360, { align: "center" });

    pdf.setFontSize(16);
    pdf.text(cert.courseTitle, 297.5, 390, { align: "center" });

    pdf.setFontSize(12);
    pdf.text(`Issued At: ${formatDate(cert.issuedAt)}`, 297.5, 420, { align: "center" });

    pdf.text(`Certificate ID: ${cert.certificateId}`, 40, 760);

    pdf.save(`certificate-${cert.certificateId}.pdf`);
  };

  return (
    <div className="container py-4">
      <h2 className="mb-3">My Certificates</h2>

      {/* FILTERS */}
      <div className="row g-2 mb-3">
        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Filter by course title..."
            value={courseFilter}
            onChange={(e) => {
              setCourseFilter(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Certificate ID..."
            value={certificateIdFilter}
            onChange={(e) => {
              setCertificateIdFilter(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="col-md-3">
          <input
            className="form-control"
            type="date"
            value={issuedDateFilter}
            onChange={(e) => {
              setIssuedDateFilter(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <div className="col-md-3">
          <input
            className="form-control"
            placeholder="Enrollment ID..."
            value={enrollmentIdFilter}
            onChange={(e) => {
              setEnrollmentIdFilter(e.target.value);
              setPage(1);
            }}
          />
        </div>
      </div>

      {/* TABLE */}
      <table className="table table-striped">
        <thead className="table-dark">
          <tr>
            <th>Certificate ID</th>
            <th>Course</th>
            <th>Issued At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {paginated.map((c) => (
            <tr key={c.certificateId}>
              <td>{c.certificateId}</td>
              <td>{c.courseTitle}</td>
              <td>{formatDate(c.issuedAt)}</td>
              <td>
                <button
                  className="btn btn-sm btn-outline-secondary me-2"
                  onClick={() => setSelectedCert(c)}
                >
                  View
                </button>
                <button
                  className="btn btn-sm btn-primary"
                  onClick={() => handleDownloadPdf(c)}
                >
                  Download PDF
                </button>
              </td>
            </tr>
          ))}

          {paginated.length === 0 && (
            <tr>
              <td colSpan="4" className="text-center text-muted">
                No certificates found.
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div className="d-flex justify-content-center gap-2 mt-3">
        <button
          className="btn btn-secondary"
          disabled={page === 1}
          onClick={() => setPage((p) => Math.max(1, p - 1))}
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
          onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
        >
          Next
        </button>
      </div>

      {/* PREVIEW CARD */}
      {selectedCert && (
        <div className="card mt-4 shadow-sm">
          <div className="card-header d-flex justify-content-between">
            <strong>Certificate Preview</strong>
            <button className="btn-close" onClick={() => setSelectedCert(null)} />
          </div>

          <div className="card-body">
            <h5>{selectedCert.courseTitle}</h5>
            <p><strong>Certificate ID:</strong> {selectedCert.certificateId}</p>
            <p><strong>Enrollment ID:</strong> {selectedCert.enrollmentId}</p>
            <p><strong>Issued At:</strong> {formatDate(selectedCert.issuedAt)}</p>

            <button
              className="btn btn-primary me-2"
              onClick={() => handleDownloadPdf(selectedCert)}
            >
              Download PDF
            </button>

            <button className="btn btn-outline-secondary" onClick={() => setSelectedCert(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserCertificatesPage;
