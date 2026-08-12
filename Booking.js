const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            trim: true,
            lowercase: true
        },

        destination: {
            type: String,
            required: true,
            trim: true
        },

        travelers: {
            type: Number,
            required: true,
            min: 1
        },

        travelDate: {
            type: Date,
            required: true
        },

        message: {
            type: String,
            trim: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Booking", bookingSchema);