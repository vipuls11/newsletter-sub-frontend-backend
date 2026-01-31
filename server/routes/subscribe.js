const express = require("express");
const router = express.Router();
const Subscriber = require("../models/Subscriber");
const transporter = require("../config/mailer");

router.post("/", async (req, res) => {
    const { email } = req.body;

    if (!email) {
        return res.status(400).json({ message: "Email is required" });
    }

    try {
        // Save email
        const newSubscriber = new Subscriber({ email });
        await newSubscriber.save();

        // Send confirmation email
        await transporter.sendMail({
            from: `"Newsletter" <${process.env.EMAIL_USER}>`,
            to: email,
            subject: "Thanks for subscribing 🎉",
            html: `
        <h2>Welcome!</h2>
        <p>You have successfully subscribed to our newsletter.</p>
      `,
        });

        res.status(200).json({ message: "Subscribed successfully" });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: "Email already subscribed" });
        }
        res.status(500).json({ message: "Server error" });
    }
});

module.exports = router;
