const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");
const { protect } = require("../middleware/auth");
const { sendConfirmationEmail } = require("../utils/email");

// ---- PUBLIC ROUTES ----

// POST /api/bookings — Create new booking (public)
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, service, date, timeSlot, notes } = req.body;

    // Check if slot already taken
    const existing = await Booking.findOne({
      date,
      timeSlot,
      status: { $ne: "cancelled" },
    });

    if (existing) {
      return res.status(400).json({
        message: "This time slot is already booked. Please choose another slot.",
      });
    }

    const booking = await Booking.create({ name, email, phone, service, date, timeSlot, notes });

    // Send confirmation email (non-blocking)
    sendConfirmationEmail(booking);

    res.status(201).json({
      message: "🎉 Booking confirmed! Check your email for details.",
      booking,
    });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// GET /api/bookings/slots?date=2024-01-15 — Get booked slots for a date (public)
router.get("/slots", async (req, res) => {
  try {
    const { date } = req.query;
    if (!date) return res.status(400).json({ message: "Date is required" });

    const bookings = await Booking.find({
      date,
      status: { $ne: "cancelled" },
    }).select("timeSlot");

    res.json({ bookedSlots: bookings.map((b) => b.timeSlot) });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ---- ADMIN ROUTES (protected) ----

// GET /api/bookings — Get all bookings (admin only)
router.get("/", protect, async (req, res) => {
  try {
    const { status, date } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (date) filter.date = date;

    const bookings = await Booking.find(filter).sort({ createdAt: -1 });
    res.json({ bookings, total: bookings.length });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// PATCH /api/bookings/:id — Update booking status (admin only)
router.patch("/:id", protect, async (req, res) => {
  try {
    const { status } = req.body;
    const booking = await Booking.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking updated!", booking });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// DELETE /api/bookings/:id — Delete a booking (admin only)
router.delete("/:id", protect, async (req, res) => {
  try {
    const booking = await Booking.findByIdAndDelete(req.params.id);
    if (!booking) return res.status(404).json({ message: "Booking not found" });
    res.json({ message: "Booking deleted!" });
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
