import axios from 'axios';
const BASE = process.env.REACT_APP_API_URL || 'http://localhost:4000/api';
export default {
  get: (p) => axios.get(`${BASE}${p}`),
  post: (p, d) => axios.post(`${BASE}${p}`, d),
  put: (p, d) => axios.put(`${BASE}${p}`, d),
  delete: (p) => axios.delete(`${BASE}${p}`)
};
