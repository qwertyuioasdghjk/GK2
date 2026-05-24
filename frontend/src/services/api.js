import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Backend URL
});

export const getTeachers = (page = 1, limit = 10) => api.get(`/teachers?page=${page}&limit=${limit}`);
export const createTeacher = (data) => api.post('/teachers', data);
export const getPositions = () => api.get('/positions');

export default api;
