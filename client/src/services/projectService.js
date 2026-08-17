import api from './api';

// Fetch all projects from the backend
export const getAllProjects = async () => {
  const response = await api.get('/projects');
  return response.data;
};

// Fetch only featured projects from the backend
export const getFeaturedProjects = async () => {
  const response = await api.get('/projects/featured');
  return response.data;
};