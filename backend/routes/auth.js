const express = require('express');
const { auth } = require('../config/firebase');
const User = require('../models/User');
const router = express.Router();

router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const userRecord = await auth.createUser({ email, password });
    await User.create(userRecord.uid, { email, name, createdAt: new Date() });
    res.status(201).json({ uid: userRecord.uid, email });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    res.json({ message: 'Use Firebase Auth for login' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

module.exports = router;
