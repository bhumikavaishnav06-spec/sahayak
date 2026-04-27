import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from "recharts";

export default function Admin() {
  const [requests, setRequests] = useState([]);
  const [volunteers, setVolunteers] = useState([]);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));

    // 🔒 Protect Admin Page
    if (!user || user.role !== "Admin") {
      alert("Access denied");
      navigate("/");
      return;
    }

    setRequests(JSON.parse(localStorage.getItem("requests")) || []);
    setVolunteers(JSON.parse(localStorage.getItem("volunteers")) || []);
  }, []);

  // 🔹 Simulated analytics (prototype)
  const users = JSON.parse(localStorage.getItem("users")) || [];

  const userCount = users.filter(u => u.role === "User").length;
  const volunteerCount = users.filter(u => u.role === "Volunteer").length;

  const completed = Math.floor(requests.length * 0.7); // fake completion
  const efficiency = requests.length
    ? Math.round((completed / requests.length) * 100)
    : 0;

  const assignedCount = requests.filter(r => r.assignedTo).length;

  const filteredRequests = requests.filter(r =>
    r.name?.toLowerCase().includes(search.toLowerCase())
  );

  const chartData = [
    { name: "Users", value: userCount },
    { name: "Volunteers", value: volunteerCount },
    { name: "Requests", value: requests.length },
    { name: "Completed", value: completed }
  ];

  return (
    <div className="admin">

      {/* HEADER */}
      <div className="admin-header">
        <h1>🛠 Admin Dashboard</h1>
        <input
          placeholder="Search requests..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* STATS */}
      <div className="stats">
        <div className="stat-card">
          <h2>{requests.length}</h2>
          <p>Requests</p>
        </div>

        <div className="stat-card">
          <h2>{volunteers.length}</h2>
          <p>Volunteers</p>
        </div>

        <div className="stat-card">
          <h2>{assignedCount}</h2>
          <p>Assigned</p>
        </div>

        <div className="stat-card">
          <h2>{efficiency}%</h2>
          <p>Efficiency</p>
        </div>
      </div>

      {/* ANALYTICS */}
      <div className="admin-section">
        <h2>📊 System Analytics</h2>

        <BarChart width={500} height={300} data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#5f7cff" />
        </BarChart>

        <div className="insights">
          <p>👥 Total Users: <b>{userCount}</b></p>
          <p>🙋 Volunteers Active: <b>{volunteerCount}</b></p>
          <p>📦 Requests Handled: <b>{completed}</b></p>
          <p>⚡ Efficiency: <b>{efficiency}%</b></p>
        </div>
      </div>

      {/* AI INSIGHTS */}
      <div className="admin-section">
        <h2>🧠 AI Insights</h2>

        {efficiency < 50 && (
          <p>⚠️ Low efficiency detected. More volunteers needed.</p>
        )}

        {volunteerCount < userCount && (
          <p>📉 Volunteer shortage in some areas.</p>
        )}

        {efficiency > 70 && (
          <p>✅ System performing efficiently.</p>
        )}
      </div>

      {/* MAIN GRID */}
      <div className="admin-grid">

        {/* REQUESTS */}
        <div className="admin-section">
          <h2>📋 Requests</h2>

          {filteredRequests.map((r, i) => (
            <div key={i} className="admin-card">
              <h3>{r.name}</h3>
              <p>📍 {r.location}</p>
              <p>
                🤝 Assigned:{" "}
                <span className={r.assignedTo ? "green" : "red"}>
                  {r.assignedTo || "Pending"}
                </span>
              </p>
            </div>
          ))}
        </div>

        {/* VOLUNTEERS */}
        <div className="admin-section">
          <h2>🙋 Volunteers</h2>

          {volunteers.map((v, i) => (
            <div key={i} className="admin-card">
              <h3>{v.name}</h3>
              <p>📍 {v.location}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}