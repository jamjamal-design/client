import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:8080', // Your backend URL
  withCredentials: true,
});

// Use an interceptor to add the auth token to every request
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;