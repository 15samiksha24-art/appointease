import { useState, useEffect } from "react";
import API_BASE from "../api";

const ALL_SLOTS = [
  "09:00 AM","09:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM",
  "12:00 PM","02:00 PM","02:30 PM","03:00 PM","03:30 PM","04:00 PM",
  "04:30 PM","05:00 PM",
];

const SERVICES = ["Consultation", "Follow-up", "Check-up", "Treatment", "Other"];

const emptyForm = { name:"", email:"", phone:"", service:"", date:"", timeSlot:"", notes:"" };

export default function BookingForm() {
  const [form, setForm] = useState(emptyForm);
  const [bookedSlots, setBookedSlots] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (form.date) {
      fetch(`${API_BASE}/bookings/slots?date=${form.date}`)
        .then((r) => r.json())
        .then((d) => setBookedSlots(d.bookedSlots || []))
        .catch(() => setBookedSlots([]));
    }
  }, [form.date]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.timeSlot) return setError("Please select a time slot.");
    setLoading(true);
    setError("");

    try {
      const res = await fetch(`${API_BASE}/bookings`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) setError(data.message || "Something went wrong.");
      else { setSuccess(true); setForm(emptyForm); }
    } catch {
      setError("Cannot connect to server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const today = new Date().toISOString().split("T")[0];

  if (success) {
    return (
      <div className="success-box">
        <div className="success-icon">🎉</div>
        <h2>Booking Confirmed!</h2>
        <p>A confirmation email has been sent to your inbox.</p>
        <button onClick={() => setSuccess(false)} className="btn-primary" style={{width:"auto",padding:"0.7rem 2rem"}}>
          Book Another Appointment
        </button>
      </div>
    );
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2>📅 Book an Appointment</h2>
        <p>Fill in the details below and we'll confirm your slot</p>
      </div>

      {error && <div className="error-msg">⚠️ {error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-row">
          <div className="form-group">
            <label>Full Name *</label>
            <input name="name" value={form.name} onChange={handleChange} placeholder="John Doe" required />
          </div>
          <div className="form-group">
            <label>Phone Number *</label>
            <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 98765 43210" required />
          </div>
        </div>

        <div className="form-group">
          <label>Email Address *</label>
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="john@email.com" required />
        </div>

        <div className="form-group">
          <label>Select Service *</label>
          <select name="service" value={form.service} onChange={handleChange} required>
            <option value="">-- Choose a service --</option>
            {SERVICES.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>

        <div className="form-group">
          <label>Preferred Date *</label>
          <input type="date" name="date" value={form.date} onChange={handleChange} min={today} required />
        </div>

        {form.date && (
          <div className="form-group">
            <label>Select Time Slot *</label>
            <div className="slots-grid">
              {ALL_SLOTS.map((slot) => {
                const isBooked = bookedSlots.includes(slot);
                return (
                  <button type="button" key={slot}
                    className={`slot-btn ${isBooked ? "booked" : ""} ${form.timeSlot === slot ? "selected" : ""}`}
                    onClick={() => !isBooked && setForm({ ...form, timeSlot: slot })}
                    disabled={isBooked}>
                    {slot}
                  </button>
                );
              })}
            </div>
            {form.timeSlot && <p className="slot-selected-msg">✅ Selected: <strong>{form.timeSlot}</strong></p>}
          </div>
        )}

        <div className="form-group">
          <label>Additional Notes (optional)</label>
          <textarea name="notes" value={form.notes} onChange={handleChange}
            placeholder="Any special requirements or symptoms..." rows={3} />
        </div>

        <button type="submit" className="btn-primary" disabled={loading || !form.timeSlot}>
          {loading ? "⏳ Booking..." : "✅ Confirm Appointment"}
        </button>
      </form>
    </div>
  );
}
