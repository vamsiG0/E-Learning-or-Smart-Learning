// src/pages/AdminCoursesPage.jsx

import React, { useEffect, useState } from "react";
import {
  apiGetAllCourses,
  apiCreateCourse,
  apiDeleteCourse,
  apiUpdateCourse,
} from "../api";
import { useAuth } from "../AuthContext";

const emptyCourse = {
  title: "",
  instructor: "",
  description: "",
  difficulty: "Beginner",
  lessons: [],
};

const PAGE_SIZE = 5;

const AdminCoursesPage = () => {
  const { token } = useAuth();
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [form, setForm] = useState(emptyCourse);
  const [editingId, setEditingId] = useState(null);
  const [msg, setMsg] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // NEW STATES FOR MODAL
  const [deleteId, setDeleteId] = useState(null);

  const load = () => {
    apiGetAllCourses()
      .then(setCourses)
      .catch(console.error);
  };

  useEffect(load, []);

  useEffect(() => setCurrentPage(1), [search, courses]);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleLessonChange = (index, field, value) => {
    setForm((f) => {
      const lessons = [...(f.lessons || [])];
      lessons[index] = { ...lessons[index], [field]: value };
      return { ...f, lessons };
    });
  };

  const handleAddLesson = () =>
    setForm((f) => ({
      ...f,
      lessons: [...(f.lessons || []), { title: "", content: "" }],
    }));

  const handleRemoveLesson = (index) =>
    setForm((f) => {
      const lessons = [...(f.lessons || [])];
      lessons.splice(index, 1);
      return { ...f, lessons };
    });

  const resetForm = () => {
    setForm(emptyCourse);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg("");

    const dto = {
      title: form.title,
      instructor: form.instructor,
      description: form.description,
      difficulty: form.difficulty,
      lessons: form.lessons || [],
    };

    try {
      if (editingId) {
        await apiUpdateCourse(token, editingId, dto);
        setMsg("Course updated successfully");
      } else {
        await apiCreateCourse(token, dto);
        setMsg("Course created successfully");
      }
      resetForm();
      load();
    } catch (err) {
      setMsg("Save failed: " + err.message);
    }
  };

  // ------------------ DELETE HANDLING -------------------

  const openDeleteModal = (id) => {
    setDeleteId(id);
    const modal = new window.bootstrap.Modal(
      document.getElementById("deleteModal")
    );
    modal.show();
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    await apiDeleteCourse(token, deleteId);
    if (editingId === deleteId) resetForm();
    setDeleteId(null);
    load();
  };

  // ------------------------------------------------------

  const handleEdit = (course) => {
    setEditingId(course.id);
    setForm({
      title: course.title || "",
      instructor: course.instructor || "",
      description: course.description || "",
      difficulty: course.difficulty || "Beginner",
      lessons: course.lessons ? [...course.lessons] : [],
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // FILTER + PAGINATION
  const filtered = courses.filter((c) =>
    c.title.toLowerCase().includes(search.toLowerCase())
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageCourses = filtered.slice(start, start + PAGE_SIZE);

  const goToPage = (p) => {
    if (p < 1 || p > totalPages) return;
    setCurrentPage(p);
  };

  return (
    <div className="container py-4">
      <h2>Manage Courses</h2>
      {msg && <div className="alert alert-info my-2">{msg}</div>}

      <div className="row">
        {/* LEFT FORM */}
        <div className="col-md-6">
          <h4>{editingId ? "Edit Course" : "Add Course"}</h4>

          <form onSubmit={handleSubmit}>
            <div className="mb-2">
              <label className="form-label">Title</label>
              <input
                name="title"
                className="form-control"
                value={form.title}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Instructor</label>
              <input
                name="instructor"
                className="form-control"
                value={form.instructor}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                className="form-control"
                value={form.description}
                onChange={handleChange}
              />
            </div>

            <div className="mb-2">
              <label className="form-label">Difficulty</label>
              <select
                name="difficulty"
                className="form-select"
                value={form.difficulty}
                onChange={handleChange}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            <hr />
            <h5>Lessons</h5>

            {(form.lessons || []).map((lesson, idx) => (
              <div key={idx} className="border rounded p-2 mb-2">
                <div className="mb-2">
                  <label className="form-label">Lesson Title</label>
                  <input
                    className="form-control"
                    value={lesson.title || ""}
                    onChange={(e) =>
                      handleLessonChange(idx, "title", e.target.value)
                    }
                    required
                  />
                </div>

                <div className="mb-2">
                  <label className="form-label">Content</label>
                  <textarea
                    className="form-control"
                    value={lesson.content || ""}
                    onChange={(e) =>
                      handleLessonChange(idx, "content", e.target.value)
                    }
                  />
                </div>

                <button
                  type="button"
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => handleRemoveLesson(idx)}
                >
                  Remove Lesson
                </button>
              </div>
            ))}

            <button
              type="button"
              className="btn btn-sm btn-outline-secondary mb-3"
              onClick={handleAddLesson}
            >
              + Add Lesson
            </button>

            <div className="mt-3">
              <button className="btn btn-primary me-2" type="submit">
                {editingId ? "Save Changes" : "Add Course"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* RIGHT TABLE */}
        <div className="col-md-6">
          <h4>All Courses</h4>

          <input
            className="form-control mb-2"
            placeholder="Filter by title..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <table className="table table-striped">
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Instructor</th>
                <th>Difficulty</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {pageCourses.map((c) => (
                <tr key={c.id}>
                  <td>{c.id}</td>
                  <td>{c.title}</td>
                  <td>{c.instructor}</td>
                  <td>{c.difficulty}</td>

                  <td>
                    <button
                      className="btn btn-sm btn-outline-secondary me-1"
                      onClick={() => handleEdit(c)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => openDeleteModal(c.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Pagination */}
          <nav>
            <ul className="pagination">
              <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                <button
                  className="page-link"
                  onClick={() => goToPage(currentPage - 1)}
                >
                  Prev
                </button>
              </li>

              {Array.from({ length: totalPages }).map((_, i) => (
                <li
                  key={i}
                  className={`page-item ${
                    currentPage === i + 1 ? "active" : ""
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() => goToPage(i + 1)}
                  >
                    {i + 1}
                  </button>
                </li>
              ))}

              <li
                className={`page-item ${
                  currentPage === totalPages ? "disabled" : ""
                }`}
              >
                <button
                  className="page-link"
                  onClick={() => goToPage(currentPage + 1)}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </div>
      </div>

      {/* ------------ DELETE CONFIRM MODAL ------------ */}
      <div
        className="modal fade"
        id="deleteModal"
        tabIndex="-1"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title">Confirm Delete</h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
              ></button>
            </div>

            <div className="modal-body">
              Are you sure you want to delete this course?
            </div>

            <div className="modal-footer">
              <button
                className="btn btn-secondary"
                data-bs-dismiss="modal"
              >
                Cancel
              </button>

              <button
                className="btn btn-danger"
                data-bs-dismiss="modal"
                onClick={confirmDelete}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
      {/* ------------------------------------------------ */}
    </div>
  );
};

export default AdminCoursesPage;
