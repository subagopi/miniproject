const Booking = require("../models/Booking");

// ✅ Book a service
exports.bookService = async (req, res) => {
  try {
    const { userId, caretakerId, date, time, address } = req.body;

    if (!userId || !caretakerId || !date || !time || !address) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newBooking = await Booking.create({
      userId,
      caretakerId,
      date,
      time,
      address,
    });

    return res.status(201).json({
      message: "Service booked successfully",
      booking: newBooking,
    });
  } catch (err) {
    console.error("Booking Error:", err);
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};

// ✅ Fetch all bookings for a user
exports.getUserBookings = async (req, res) => {
  try {
    const { userId } = req.params;
    const bookings = await Booking.find({ userId }).populate("caretakerId", "name serviceType");
    return res.status(200).json(bookings);
  } catch (err) {
    console.error("Get User Bookings Error:", err);
    return res.status(500).json({ message: "Server error" });
  }
};
