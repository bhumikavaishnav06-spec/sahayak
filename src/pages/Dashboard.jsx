export default function Dashboard({ user }) {
  return (
    <div className="page">
      <h1>📊 Dashboard</h1>

      {/* USER VIEW */}
      {user?.role === "User" && (
        <div className="card">
          <h3>Your Requests</h3>
          <p>You can track your help requests here.</p>
        </div>
      )}

      {/* VOLUNTEER VIEW */}
      {user?.role === "Volunteer" && (
        <div className="card">
          <h3>Your Tasks</h3>
          <p>View assigned tasks and help people.</p>
        </div>
      )}

      {/* ADMIN VIEW */}
      {user?.role === "Admin" && (
        <div className="card">
          <h3>System Overview</h3>
          <p>Manage users, volunteers and requests.</p>
        </div>
      )}
    </div>
  );
}