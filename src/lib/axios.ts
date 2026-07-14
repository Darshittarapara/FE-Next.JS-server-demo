import axios from 'axios';

const api = axios.create({
  baseURL: 'https://be-next-js-server-demo.onrender.com/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // You can add auth tokens here if needed in the future
    // console.log(`[Axios Request] ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('[Axios Request Error]', error);
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    // console.log(`[Axios Response] ${response.status} from ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('[Axios Response Error]', error?.response?.data || error.message);
    // You can handle global errors here, e.g., redirect on 401
    return Promise.reject(error);
  }
);

export default api;
