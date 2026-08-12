const express = require("express");
const Booking = require("../models/Booking");
const verifyAdmin = require("../middleware/authMiddleware");

const router = express.Router();


// ==========================================
// CREATE BOOKING
// Website users ke liye
// ==========================================

router.post("/", async (req, res) => {

    try {

        const {
            name,
            email,
            phone,
            destination,
            travelers,
            travelDate,
            message
        } = req.body;


        // Required fields check
        if (
            !name ||
            !email ||
            !phone ||
            !destination ||
            !travelers ||
            !travelDate
        ) {

            return res.status(400).json({
                message: "Please fill all required fields."
            });

        }


        // Create booking
        const booking = await Booking.create({
            name,
            email,
            phone,
            destination,
            travelers,
            travelDate,
            message
        });


        // Success response
        res.status(201).json({

            message: "Booking created successfully ✅",

            booking

        });

    } catch (error) {

        console.error("Booking Error:", error);

        res.status(500).json({

            message: "Something went wrong.",

            error: error.message

        });

    }

});


// ==========================================
// GET ALL BOOKINGS
// Admin Dashboard ke liye
// ==========================================

router.get("/", verifyAdmin, async (req, res) => {

    try {

        const bookings = await Booking
            .find()
            .sort({ createdAt: -1 });


        res.status(200).json({

            count: bookings.length,

            bookings

        });

    } catch (error) {

        console.error("Get Bookings Error:", error);

        res.status(500).json({

            message: "Failed to fetch bookings.",

            error: error.message

        });

    }

});


module.exports = router;