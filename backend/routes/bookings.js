const express = require('express');
const Booking = require('../models/Booking');
const { verifyToken } = require('../middleware/auth');
const router = express.Router();

router.get('/user/:userId', verifyToken, async (req, res) => {
  try {
    const bookings = await Booking.getByUser(req.params.userId);
    res.json(bookings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', verifyToken, async (req, res) => {
  try {
    const booking = await Booking.getById(req.params.id);
    res.json(booking);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', verifyToken, async (req, res) => {
  try {
    const booking = await Booking.create(req.body);
    res.status(201).json(booking);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/:id/cancel', verifyToken, async (req, res) => {
  try {
    await Booking.cancel(req.params.id);
    res.json({ message: 'Booking cancelled' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
