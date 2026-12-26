import axios from 'axios'

const api = axios.create({
    baseURL : import.meta.env.VITE_SERVER_BASEURL
});

api.interceptors.request.use(
  function (config) {
    console.log(`METHOD : ${config.method}`);
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  function (response) {
    return response.data;
  },
  function (error) {
    return Promise.reject(error);
  }
);

export default api;