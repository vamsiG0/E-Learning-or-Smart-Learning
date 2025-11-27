import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  apiGetCourseById,
  apiEnrollUser,
  apiGetEnrollmentsByUser,
} from "../api";
import { useAuth } from "../AuthContext";

const CourseDetailsPage = () => {
  const { id } = useParams();
  const { user, token, loading } = useAuth();

  const [course, setCourse] = useState(null);
  const [error, setError] = useState("");
  const [enrollMsg, setEnrollMsg] = useState("");
  const [alreadyEnrolled, setAlreadyEnrolled] = useState(false);

  // Fetch course
  useEffect(() => {
    apiGetCourseById(id)
      .then(setCourse)
      .catch((e) => setError(e.message));
  }, [id]);

  // Check if user is already enrolled
  useEffect(() => {
    if (!user) return;

    apiGetEnrollmentsByUser(token, user.id)
      .then((list) => {
        const exists = list.some((e) => e.courseId === Number(id));
        setAlreadyEnrolled(exists);
      })
      .catch(() => {});
  }, [user, id, token]);

  if (loading) {
    return (
      <div className="container py-4">
        <div className="spinner-border" />
      </div>
    );
  }

  if (!course) {
    return (
      <div className="container py-4">
        <div className="spinner-border" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-4">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  const handleEnroll = async () => {
    setEnrollMsg("");

    if (!user) {
      setEnrollMsg("Please login to enroll.");
      return;
    }

    if (alreadyEnrolled) {
      setEnrollMsg("You already enrolled.");
      return;
    }

    const payload = {
      userId: user.id,
      courseId: course.id,
      courseTitle: course.title,
      userName: user.name,
    };

    try {
      await apiEnrollUser(token, payload);
      setEnrollMsg("Enrolled successfully!");
      setAlreadyEnrolled(true); // update UI instantly
    } catch (e) {
      setEnrollMsg("Failed to enroll: " + e.message);
    }
  };

  return (
    <div className="container py-4">
      <h2>{course.title}</h2>

      <p className="text-muted">
        Instructor: {course.instructor} | Difficulty: {course.difficulty}
      </p>

      <p>{course.description}</p>

      {/* Smart Enroll Button */}
      {!alreadyEnrolled ? (
        <button className="btn btn-success mb-3" onClick={handleEnroll}>
          Enroll Now
        </button>
      ) : (
        <button className="btn btn-secondary mb-3" disabled>
          Already Enrolled
        </button>
      )}

      {enrollMsg && <div className="alert alert-info mt-2">{enrollMsg}</div>}

      <h4 className="mt-4">Lessons</h4>

      {(!course.lessons || course.lessons.length === 0) && (
        <p>No lessons configured.</p>
      )}

      <ul className="list-group">
        {course.lessons?.map((l) => (
          <li className="list-group-item" key={l.id || l.title}>
            <strong>{l.title}</strong>
            <p className="mb-0">{l.content}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CourseDetailsPage;
