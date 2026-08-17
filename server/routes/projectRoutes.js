const express = require('express');

const router = express.Router();

const {
  getProjects,
  getFeaturedProjects,
  getProjectById,
} = require('../controllers/projectController');

// Get all projects
router.get('/', getProjects);

// Get featured projects
// This must come before /:id
router.get('/featured', getFeaturedProjects);

// Get one project
router.get('/:id', getProjectById);

module.exports = router;