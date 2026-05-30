const express = require('express');
const Company = require('../models/Company');
const { isAdmin } = require('../middleware/adminAuth');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const companies = await Company.getAll();
    res.json(companies);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const company = await Company.getById(req.params.id);
    res.json(company);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.post('/', isAdmin, async (req, res) => {
  try {
    const company = await Company.create(req.body);
    res.status(201).json(company);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.put('/:id', isAdmin, async (req, res) => {
  try {
    const company = await Company.update(req.params.id, req.body);
    res.json(company);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.delete('/:id', isAdmin, async (req, res) => {
  try {
    await Company.delete(req.params.id);
    res.json({ message: 'Company deleted' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

module.exports = router;
