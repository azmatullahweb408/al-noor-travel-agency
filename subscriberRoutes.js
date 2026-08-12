const express = require("express");
const Subscriber = require("../models/Subscriber");
const verifyAdmin = require("../middleware/authMiddleware");

const router = express.Router();


// ==========================================
// CREATE SUBSCRIBER
// Website users ke liye
// ==========================================

router.post("/", async (req, res) => {

    try {

        const { email } = req.body;


        // Check email
        if (!email) {

            return res.status(400).json({
                message: "Please enter your email."
            });

        }


        // Convert email to lowercase
        const cleanEmail = email.trim().toLowerCase();


        // Check if already subscribed
        const existingSubscriber =
            await Subscriber.findOne({
                email: cleanEmail
            });


        if (existingSubscriber) {

            return res.status(409).json({
                message: "This email is already subscribed."
            });

        }


        // Save subscriber
        const subscriber =
            await Subscriber.create({
                email: cleanEmail
            });


        res.status(201).json({

            message: "Subscribed successfully ✅",

            subscriber

        });

    } catch (error) {

        console.error("Subscriber Error:", error);

        res.status(500).json({

            message: "Something went wrong.",

            error: error.message

        });

    }

});


// ==========================================
// GET ALL SUBSCRIBERS
// Admin Dashboard ke liye
// ==========================================

router.get("/", verifyAdmin, async (req, res) => {

    try {

        const subscribers =
            await Subscriber
                .find()
                .sort({ createdAt: -1 });


        res.status(200).json({

            count: subscribers.length,

            subscribers

        });

    } catch (error) {

        console.error("Get Subscribers Error:", error);

        res.status(500).json({

            message: "Failed to fetch subscribers.",

            error: error.message

        });

    }

});


module.exports = router;