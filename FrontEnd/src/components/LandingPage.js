import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiGetAllCourses } from "../api";
import { useAuth } from "../AuthContext";

const LandingPage = () => {
  const [courses, setCourses] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { isAuthenticated, role } = useAuth();

  useEffect(() => {
    apiGetAllCourses()
      .then((data) => setCourses(data))
      .catch((e) => setError(e.message));
  }, []);

  const handleCourseClick = (id) => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }
    // user is logged in; send user/admin accordingly
    if (role === "USER") {
      navigate(`/user/courses/${id}`);
    } else {
      navigate("/admin/courses");
    }
  };

  return (
    <div>
      {/* Hero Carousel */}
      <div
        id="heroCarousel"
        className="carousel slide"
        data-bs-ride="carousel"
      >
        <div className="carousel-indicators">
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="0"
            className="active"
            aria-current="true"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="1"
          ></button>
          <button
            type="button"
            data-bs-target="#heroCarousel"
            data-bs-slide-to="2"
          ></button>
        </div>
        <div className="carousel-inner">
          <div className="carousel-item active bg-dark text-light">
            <div className="container py-5 text-center">
              <h1>Learn Anytime, Anywhere</h1>
              <p>Smart Learning like Udemy/Coursera with microservices backend.</p>
            </div>
          </div>
          <div className="carousel-item bg-primary text-light">
            <div className="container py-5 text-center">
              <h1>Top Courses</h1>
              <p>Browse trending tech courses and improve your skills.</p>
            </div>
          </div>
          <div className="carousel-item bg-success text-light">
            <div className="container py-5 text-center">
              <h1>Track Progress & Certificates</h1>
              <p>Enroll, complete, and download certificates easily.</p>
            </div>
          </div>
        </div>
        <button
          className="carousel-control-prev"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="prev"
        >
          <span className="carousel-control-prev-icon"></span>
        </button>
        <button
          className="carousel-control-next"
          type="button"
          data-bs-target="#heroCarousel"
          data-bs-slide="next"
        >
          <span className="carousel-control-next-icon"></span>
        </button>
      </div>

      {/* Popular courses */}
      <section className="py-5">
        <div className="container">
          <h2 className="mb-4">Popular Courses</h2>
          {error && <div className="alert alert-danger">{error}</div>}
          <div className="row">
            {courses.slice(0, 6).map((c) => (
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
                      className="btn btn-primary mt-auto"
                      onClick={() => handleCourseClick(c.id)}
                    >
                      View Course
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {courses.length === 0 && !error && (
              <p>No courses available yet. Admin can add courses.</p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
