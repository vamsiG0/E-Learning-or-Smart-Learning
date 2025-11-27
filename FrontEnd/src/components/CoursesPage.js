import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiGetAllCourses } from "../api";

const CoursesPage = () => {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    apiGetAllCourses()
      .then(setCourses)
      .catch((e) => setError(e.message));
  }, []);

  const filtered = courses.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container py-4">
      <h2>All Courses</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <div className="row mb-3">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Filter by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>
      <div className="row">
        {filtered.map((c) => (
          <div className="col-md-4 mb-3" key={c.id}>
            <div className="card h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{c.title}</h5>
                <p className="card-text">{c.description}</p>
                <p className="text-muted">
                  Instructor: {c.instructor} <br />
                  Difficulty: {c.difficulty}
                </p>
                <button
                  className="btn btn-outline-primary mt-auto"
                  onClick={() => navigate(`/user/courses/${c.id}`)}
                >
                  View Details
                </button>
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p>No courses found with that title.</p>
        )}
      </div>
    </div>
  );
};

export default CoursesPage;
