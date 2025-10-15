import axios from 'axios';

// 👉 URL base de tu API (puedes usar variables de entorno también)
const API_BASE_URL = 'https://rimac-front-end-challenge.netlify.app/api/';

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10s
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosInstance.interceptors.request.use(
  async (config) => {
    /* const token = null;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    } */
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.log('Error en respuesta:', error.response.data);
    } else {
      console.log('Error en petición:', error.message);
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;