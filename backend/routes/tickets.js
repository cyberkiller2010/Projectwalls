const express = require('express');
const Ticket = require('../models/Ticket');
const { verifyToken } = require('../middleware/auth');
const ticketService = require('../services/ticketService');
const router = express.Router();

router.get('/:id', verifyToken, async (req, res) => {
  try {
    const ticket = await Ticket.getById(req.params.id);
    res.json(ticket);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/booking/:bookingId', verifyToken, async (req, res) => {
  try {
    const tickets = await Ticket.getByBooking(req.params.bookingId);
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', verifyToken, async (req, res) => {
  try {
    const ticket = await ticketService.generateTicket(req.body);
    res.status(201).json(ticket);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
