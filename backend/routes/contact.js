const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// Get all contact submissions
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Submit contact form
router.post('/', async (req, res) => {
  const contact = new Contact({
    name: req.body.name,
    email: req.body.email,
    message: req.body.message
  });

  try {
    const newContact = await contact.save();
    res.status(201).json({ 
      message: 'Contact form submitted successfully',
      contact: newContact 
    });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;