const USER_BASE = "http://localhost:8081/api";
const COURSE_BASE = "http://localhost:8082/api/courses";
const ENROLL_BASE = "http://localhost:8083/enrollment";
const CERT_BASE = "http://localhost:8084/certificate";

const jsonHeaders = (token) => ({
  "Content-Type": "application/json",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
});

// ---------- AUTH / USER ----------
export async function apiSignup(body) {
  const res = await fetch(`${USER_BASE}/auth/signup`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error(await res.text());
  return res.json();
}

export async function apiLogin(body) {
  const res = await fetch(`${USER_BASE}/auth/login`, {
    method: "POST",
    headers: jsonHeaders(),
    body: JSON.stringify(body),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data);
  return data;
}

export async function apiGetCurrentUser(token) {
  const res = await fetch(`${USER_BASE}/users/me`, {
    headers: jsonHeaders(token),
  });

  if (!res.ok) throw new Error("Failed to load user");
  return res.json();
}

export async function apiUpdateUser(token, body) {
  const res = await fetch(`${USER_BASE}/users/update`, {
    method: "PUT",
    headers: jsonHeaders(token),
    body: JSON.stringify(body),
  });

  if (!res.ok) throw new Error("Update failed");
  return res.json();
}

// ---------- COURSES ----------
export async function apiGetAllCourses() {
  const res = await fetch(`${COURSE_BASE}/all`);
  if (!res.ok) throw new Error("Failed to load courses");
  return res.json();
}

export async function apiGetCourseById(id) {
  const res = await fetch(`${COURSE_BASE}/id/${id}`);
  if (!res.ok) throw new Error("Failed to load course");
  return res.json();
}

export async function apiGetCourseByTitle(title) {
  const res = await fetch(`${COURSE_BASE}/title/${encodeURIComponent(title)}`);
  if (!res.ok) throw new Error("Failed to load by title");
  return res.json();
}

export async function apiCreateCourse(token, dto) {
  const res = await fetch(`${COURSE_BASE}/create`, {
    method: "POST",
    headers: jsonHeaders(token),
    body: JSON.stringify(dto),
  });

  if (!res.ok) throw new Error("Failed to create");
  return res.json();
}

export async function apiUpdateCourse(token, id, dto) {
  const res = await fetch(`${COURSE_BASE}/update/${id}`, {
    method: "PUT",
    headers: jsonHeaders(token),
    body: JSON.stringify(dto),
  });

  if (!res.ok) throw new Error("Update failed");
  return res.json();
}

export async function apiDeleteCourse(token, id) {
  const res = await fetch(`${COURSE_BASE}/delete/${id}`, {
    method: "DELETE",
    headers: jsonHeaders(token),
  });

  if (!res.ok) throw new Error("Delete failed");
  return res.text();
}

// ---------- ENROLLMENTS ----------
export async function apiEnrollUser(token, payload) {
  const res = await fetch(`${ENROLL_BASE}`, {
    method: "POST",
    headers: jsonHeaders(token),
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Enroll failed");
  return res.json();
}

export async function apiGetEnrollmentsByUser(token, userId) {
  const res = await fetch(`${ENROLL_BASE}/user/${userId}`, {
    headers: jsonHeaders(token),
  });

  if (!res.ok) throw new Error("Failed to load user enrollments");
  return res.json();
}

export async function apiGetEnrollmentsByCourse(token, courseId) {
  const res = await fetch(`${ENROLL_BASE}/course/${courseId}`, {
    headers: jsonHeaders(token),
  });

  if (!res.ok) throw new Error("Failed to load course enrollments");
  return res.json();
}

// ⭐ NEW ENDPOINT: GET ALL ENROLLMENTS
export async function apiGetAllEnrollments(token) {
  const res = await fetch(`${ENROLL_BASE}/all`, {
    headers: jsonHeaders(token),
  });

  if (!res.ok) throw new Error("Failed to load all enrollments");
  return res.json();
}

export async function apiUpdateEnrollmentStatus(token, userId, enrollmentId, status) {
  const res = await fetch(`${ENROLL_BASE}/update/${userId}/${enrollmentId}/${status}`, {
    method: "PUT",
    headers: jsonHeaders(token),
  });

  if (!res.ok) throw new Error("Failed to update status");
  return res.json();
}

export async function apiUnenroll(token, enrollmentId) {
  const res = await fetch(`${ENROLL_BASE}/${enrollmentId}`, {
    method: "DELETE",
    headers: jsonHeaders(token),
  });

  if (!res.ok) throw new Error("Failed to unenroll");
  return true;
}

// POPULARITY
export async function apiGetCoursePopularity(token) {
  const res = await fetch(`${ENROLL_BASE}/popularity`, {
    headers: jsonHeaders(token),
  });

  if (!res.ok) throw new Error("Failed to load popularity");
  return res.json();
}

// ---------- CERTIFICATES ----------
export async function apiGetCertificatesByUser(token, userId) {
  const res = await fetch(`${CERT_BASE}/user/${userId}`, {
    headers: jsonHeaders(token),
  });

  if (!res.ok) throw new Error("Failed to load certificates");
  return res.json();
}

export async function apiGetAllCertificates(token) {
  const res = await fetch(`${CERT_BASE}/all`, {
    headers: jsonHeaders(token),
  });

  if (!res.ok) throw new Error("Failed to load certificates");
  return res.json();
}
