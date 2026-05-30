const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(express.json());
app.use(cors());

// Serve Frontend Files
app.use(express.static(path.join(__dirname, "public")));

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/busBookingDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Booking Schema
const BookingSchema = new mongoose.Schema({
    passengerName: String,
    busNumber: String,
    source: String,
    destination: String,
    journeyDate: String,
    seatNumber: Number
});

// Model
const Booking = mongoose.model("Booking", BookingSchema);

// Home Page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"));
});

// Add Booking
app.post("/add-booking", async (req, res) => {
    try {
        const booking = new Booking(req.body);
        await booking.save();

        res.status(201).json({
            message: "Booking Added Successfully",
            booking
        });

    } catch (error) {
        res.status(500).json(error);
    }
});

// View All Bookings
app.get("/bookings", async (req, res) => {
    try {
        const bookings = await Booking.find();
        res.json(bookings);

    } catch (error) {
        res.status(500).json(error);
    }
});

// Update Booking
app.put("/update-booking/:id", async (req, res) => {
    try {

        const booking =
        await Booking.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json({
            message: "Booking Updated",
            booking
        });

    } catch (error) {
        res.status(500).json(error);
    }
});

// Delete Booking
app.delete("/delete-booking/:id", async (req, res) => {
    try {

        await Booking.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message: "Booking Deleted Successfully"
        });

    } catch (error) {
        res.status(500).json(error);
    }
});

// Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});