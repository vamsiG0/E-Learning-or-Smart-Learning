import React, { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

import {
  apiGetAllCourses,
  apiGetCoursePopularity,
  apiGetAllCertificates,
} from "../api";
import { useAuth } from "../AuthContext";

const AdminDashboard = () => {
  const { user, token } = useAuth();

  const [courseCount, setCourseCount] = useState(0);
  const [certCount, setCertCount] = useState(0);
  const [totalEnrollments, setTotalEnrollments] = useState(0);

  const [popular, setPopular] = useState([]);
  const [courses, setCourses] = useState([]);

  // Reusable function to load all dashboard data
  const loadDashboard = () => {
    apiGetAllCourses()
      .then((c) => {
        setCourses(c);
        setCourseCount(c.length);
      })
      .catch(() => {});

    apiGetAllCertificates(token)
      .then((c) => setCertCount(c.length))
      .catch(() => {});

    apiGetCoursePopularity(token)
      .then((pop) => {
        setPopular(pop);

        // Total enrollments = sum of all
        const total = pop.reduce((sum, row) => sum + row[1], 0);
        setTotalEnrollments(total);
      })
      .catch(() => {});
  };

  // Load once AND auto-refresh every 5s
  useEffect(() => {
    loadDashboard();

    const interval = setInterval(() => {
      loadDashboard();
    }, 5000);

    return () => clearInterval(interval);
  }, [token]);

  // Map popularity → only existing courses
  const cleanedPopular = popular
    .filter((row) => courses.some((c) => c.id === row[0]))
    .sort((a, b) => b[1] - a[1]);

  const chartData = cleanedPopular.map((row) => ({
    title: courses.find((c) => c.id === row[0])?.title || "Unknown",
    count: row[1],
  }));

  // Pie chart colors
  const COLORS = ["#4e73df", "#1cc88a", "#36b9cc", "#f6c23e", "#e74a3b", "#8e44ad"];

  const renderLabel = ({ name, percent }) =>
    `${name} (${(percent * 100).toFixed(1)}%)`;

  return (
    <div className="container py-4">
      <h2>Admin Dashboard</h2>
      <p className="text-muted">Welcome, {user?.name}</p>

      {/* DASHBOARD CARDS */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card text-bg-primary shadow-sm">
            <div className="card-body">
              <h5>Total Courses</h5>
              <p className="display-6">{courseCount}</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-bg-success shadow-sm">
            <div className="card-body">
              <h5>Total Certificates</h5>
              <p className="display-6">{certCount}</p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card text-bg-warning shadow-sm">
            <div className="card-body">
              <h5>Total Enrollments</h5>
              <p className="display-6">{totalEnrollments}</p>
            </div>
          </div>
        </div>
      </div>

      {/* TABLE */}
      <h4 className="mt-4">Course Popularity (Table)</h4>
      <p className="text-muted">Updated every 5 seconds</p>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>Course Title</th>
            <th>Enrollments</th>
          </tr>
        </thead>
        <tbody>
          {chartData.map((row, idx) => (
            <tr key={idx}>
              <td>{row.title}</td>
              <td>{row.count}</td>
            </tr>
          ))}
          {chartData.length === 0 && (
            <tr>
              <td colSpan="2">No popularity data yet.</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* PIE CHART */}
      <h4 className="mt-4">Course Popularity (Pie Chart)</h4>
      <div style={{ width: "100%", height: 350 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="title"
              outerRadius={120}
              label={renderLabel}
            >
              {chartData.map((entry, index) => (
                <Cell key={index} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default AdminDashboard;
