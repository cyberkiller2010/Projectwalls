const express = require('express');
const { verifyToken } = require('../middleware/auth');
const paymentService = require('../services/paymentService');
const router = express.Router();

router.post('/process', verifyToken, async (req, res) => {
  try {
    const payment = await paymentService.processPayment(req.body);
    res.status(201).json(payment);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/confirm', verifyToken, async (req, res) => {
  try {
    const confirmation = await paymentService.confirmPayment(req.body);
    res.json(confirmation);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.get('/status/:id', verifyToken, async (req, res) => {
  try {
    const status = await paymentService.getPaymentStatus(req.params.id);
    res.json(status);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
