import { useState, useEffect } from "react";
import API_BASE from "../api";

const STATUS_COLORS = { pending:"#f59e0b", confirmed:"#10b981", cancelled:"#ef4444" };

export default function AdminPanel({ token, onLogout }) {
  const [bookings, setBookings] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total:0, pending:0, confirmed:0, cancelled:0 });

  const headers = { "Content-Type":"application/json", Authorization:`Bearer ${token}` };

  const fetchBookings = async () => {
    setLoading(true);
    try {
      const url = filter === "all" ? `${API_BASE}/bookings` : `${API_BASE}/bookings?status=${filter}`;
      const res = await fetch(url, { headers });

      if (res.status === 401) { onLogout(); return; }

      const data = await res.json();
      const all = data.bookings || [];
      setBookings(all);

      // Calculate stats from all bookings
      const allRes = await fetch(`${API_BASE}/bookings`, { headers });
      const allData = await allRes.json();
      const allBookings = allData.bookings || [];
      setStats({
        total: allBookings.length,
        pending: allBookings.filter(b => b.status === "pending").length,
        confirmed: allBookings.filter(b => b.status === "confirmed").length,
        cancelled: allBookings.filter(b => b.status === "cancelled").length,
      });
    } catch {
      alert("Failed to load bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchBookings(); }, [filter]);

  const updateStatus = async (id, status) => {
    try {
      await fetch(`${API_BASE}/bookings/${id}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ status }),
      });
      fetchBookings();
    } catch { alert("Update failed."); }
  };

  const deleteBooking = async (id) => {
    if (!window.confirm("Are you sure you want to delete this booking?")) return;
    try {
      await fetch(`${API_BASE}/bookings/${id}`, { method: "DELETE", headers });
      fetchBookings();
    } catch { alert("Delete failed."); }
  };

  return (
    <div className="admin-wrapper">
      {/* Stats Row */}
      <div className="stats-row">
        <div className="stat-card"><div className="stat-num">{stats.total}</div><div className="stat-label">Total</div></div>
        <div className="stat-card pending"><div className="stat-num">{stats.pending}</div><div className="stat-label">Pending</div></div>
        <div className="stat-card confirmed"><div className="stat-num">{stats.confirmed}</div><div className="stat-label">Confirmed</div></div>
        <div className="stat-card cancelled"><div className="stat-num">{stats.cancelled}</div><div className="stat-label">Cancelled</div></div>
      </div>

      <div className="card">
        <div className="admin-header">
          <h2>📋 All Bookings</h2>
          <button className="btn-logout" onClick={onLogout}>Logout</button>
        </div>

        {/* Filters */}
        <div className="filter-tabs">
          {["all","pending","confirmed","cancelled"].map(f => (
            <button key={f} className={`tab-btn ${filter===f?"active":""}`} onClick={() => setFilter(f)}>
              {f.charAt(0).toUpperCase()+f.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="center-msg">⏳ Loading bookings...</p>
        ) : bookings.length === 0 ? (
          <p className="center-msg">No bookings found.</p>
        ) : (
          <div className="bookings-list">
            {bookings.map(b => (
              <div key={b._id} className="booking-card">
                <div className="booking-top">
                  <div>
                    <h3>{b.name}</h3>
                    <p className="booking-meta">🏥 {b.service} &nbsp;|&nbsp; 📅 {b.date} &nbsp;|&nbsp; 🕐 {b.timeSlot}</p>
                    <p className="booking-contact">📧 {b.email} &nbsp;|&nbsp; 📞 {b.phone}</p>
                    {b.notes && <p className="booking-notes">📝 {b.notes}</p>}
                  </div>
                  <span className="status-badge" style={{background:STATUS_COLORS[b.status]}}>
                    {b.status}
                  </span>
                </div>
                <div className="booking-actions">
                  {b.status !== "confirmed" && (
                    <button className="btn-confirm" onClick={() => updateStatus(b._id,"confirmed")}>✅ Confirm</button>
                  )}
                  {b.status !== "cancelled" && (
                    <button className="btn-cancel" onClick={() => updateStatus(b._id,"cancelled")}>❌ Cancel</button>
                  )}
                  <button className="btn-delete" onClick={() => deleteBooking(b._id)}>🗑️ Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
