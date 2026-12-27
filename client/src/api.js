import axios from 'axios';

const API = axios.create({
  baseURL: 'https://spliteasy-backend-67eo.onrender.com/api',
});

export default API;
