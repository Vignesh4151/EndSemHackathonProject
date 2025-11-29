import "./AdminDashboard.css";

export default function AdminDashboard() {
  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>
      <p>Welcome, Administrator! Manage system and users here.</p>

      <div className="admin-actions">
        <div className="admin-card">View All Users</div>
        <div className="admin-card">Manage Submissions</div>
        <div className="admin-card">System Settings</div>
      </div>
    </div>
  );
}
