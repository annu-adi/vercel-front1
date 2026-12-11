const express = require('express');
const Razorpay = require('razorpay');
const crypto = require('crypto');
require('dotenv').config();

const router = express.Router();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// 1. ORDER BANAO - jab user Pay kare
router.post('/create-order', async (req, res) => {
  try {
    const { amount } = req.body; // amount rupees me aayega, jaise 500

    const options = {
      amount: amount * 100, // Razorpay paise me leta hai, isliye * 100
      currency: "INR",
      receipt: "order_" + Date.now(),
    };

    const order = await razorpay.orders.create(options);
    res.json(order); // isme order.id frontend ko bhejenge
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. PAYMENT VERIFY KARO - sabse important
router.post('/verify-payment', (req, res) => {
  const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

  const body = razorpay_order_id + "|" + razorpay_payment_id;

  const expectedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
    .update(body.toString())
    .digest("hex");

  if (expectedSignature === razorpay_signature) {
    // Yahan DB me order ko "Paid" mark karo
    res.json({ success: true, message: "Payment verified" });
  } else {
    res.status(400).json({ success: false, message: "Payment fail / Fake" });
  }
});

module.exports = router;