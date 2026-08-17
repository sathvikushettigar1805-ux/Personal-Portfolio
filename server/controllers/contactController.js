const Contact = require('../models/Contact');
const asyncHandler = require('../utils/asyncHandler');

// Save a new contact message
// POST /api/contact
const createContactMessage = asyncHandler(async (req, res) => {
  const { name, email, message } = req.body;

  const contact = await Contact.create({
    name: name.trim(),
    email: email.trim(),
    message: message.trim(),
  });

  res.status(201).json({
    success: true,
    message: 'Message received successfully',
    data: {
      id: contact._id,
      createdAt: contact.createdAt,
    },
  });
});

module.exports = {
  createContactMessage,
};