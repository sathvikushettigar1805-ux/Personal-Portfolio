import axios from 'axios';

// One shared axios instance for the whole app.
// The backend URL comes from the environment variable.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;