import RequestForm from "../components/RequestForm";
import VolunteerForm from "../components/VolunteerForm";
import SmartMap from "../components/SmartMap";
import Chatbot from "../components/Chatbot";

export default function Home() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="page">
      {/* HEADER */}
      <h1>👋 Welcome {user?.name}</h1>
      <p>
        Role: <b>{user?.role}</b>
      </p>

      {/* ================= USER VIEW ================= */}
      {user?.role === "User" && (
        <>
          <h2>📩 Create Request</h2>

          <div className="flex form-section">
            <div className="card">
              <RequestForm />
            </div>
          </div>
        </>
      )}

      {/* ================= VOLUNTEER VIEW ================= */}
      {user?.role === "Volunteer" && (
        <>
          <h2>🙋 Volunteer Dashboard</h2>

          <div className="flex form-section">
            <div className="card">
              <VolunteerForm />
            </div>
          </div>
        </>
      )}

      {/* ================= COMMON MAP ================= */}
      <SmartMap />

      {/* ================= CHATBOT ================= */}
      <Chatbot />
    </div>
  );
}