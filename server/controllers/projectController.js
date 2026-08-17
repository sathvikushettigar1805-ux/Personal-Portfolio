const Project = require('../models/Project');
const asyncHandler = require('../utils/asyncHandler');

// Get all projects
// GET /api/projects
const getProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find().sort({ order: 1 });

  res.status(200).json({
    success: true,
    count: projects.length,
    data: projects,
  });
});

// Get featured projects
// GET /api/projects/featured
const getFeaturedProjects = asyncHandler(async (req, res) => {
  const projects = await Project.find({ featured: true }).sort({ order: 1 });

  res.status(200).json({
    success: true,
    count: projects.length,
    data: projects,
  });
});

// Get a single project by ID
// GET /api/projects/:id
const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  res.status(200).json({
    success: true,
    data: project,
  });
});

module.exports = {
  getProjects,
  getFeaturedProjects,
  getProjectById,
};