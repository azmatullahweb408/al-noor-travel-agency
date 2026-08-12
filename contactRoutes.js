const express = require("express");
const Contact = require("../models/Contact");
const verifyAdmin = require("../middleware/authMiddleware");

const router = express.Router();


// ==========================================
// CREATE CONTACT MESSAGE
// Website users ke liye
// ==========================================

router.post("/", async (req, res) => {

    try {

        const {
            name,
            email,
            subject,
            message
        } = req.body;


        // Required fields check
        if (!name || !email || !subject || !message) {

            return res.status(400).json({
                message: "Please fill all fields."
            });

        }


        // Create contact message
        const contact = await Contact.create({
            name,
            email,
            subject,
            message
        });


        res.status(201).json({

            message: "Message sent successfully ✅",

            contact

        });

    } catch (error) {

        console.error("Contact Error:", error);

        res.status(500).json({

            message: "Something went wrong.",

            error: error.message

        });

    }

});


// ==========================================
// GET ALL CONTACT MESSAGES
// Admin Dashboard ke liye
// ==========================================

router.get("/", verifyAdmin, async (req, res) => {

    try {

        const contacts = await Contact
            .find()
            .sort({ createdAt: -1 });


        res.status(200).json({

            count: contacts.length,

            contacts

        });

    } catch (error) {

        console.error("Get Contacts Error:", error);

        res.status(500).json({

            message: "Failed to fetch contact messages.",

            error: error.message

        });

    }

});


module.exports = router;