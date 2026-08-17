import api from './api';

// Submits the contact form to the backend.
export const submitContactForm = async (formData) => {
  const response = await api.post('/contact', formData);
  return response.data;
};