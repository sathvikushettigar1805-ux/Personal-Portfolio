const express = require('express');

const router = express.Router();

const { createContactMessage } = require('../controllers/contactController');
const validateContact = require('../middleware/validateContact');

// Submit a contact message
router.post('/', validateContact, createContactMessage);

module.exports = router;