import axios from 'axios'

const api = axios.create({
    baseURL : import.meta.env.VITE_BASEURL
});

api.interceptors.request.use(
  function (config) {
    return config;
    console.log(`METHOD : ${config.method}`);
  },
  function (error) {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error) {
    return Promise.reject(error);
  }
);

export default api;