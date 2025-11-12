const express = require("express");
const router = express.Router();
const { bookService, getUserBookings } = require("../controllers/bookingController");

// Book service
router.post("/", bookService);

// Get user's bookings
router.get("/:userId", getUserBookings);

module.exports = router;
