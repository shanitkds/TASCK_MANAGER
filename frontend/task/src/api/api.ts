import axios from "axios";

const baseURL = import.meta.env.VITE_API_URL || "/api";

const api = axios.create({
  baseURL,
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const request = error.config;

    if (error.response?.status === 401 && !request._retry) {
      request._retry = true;

      await axios.post(
        `${baseURL}/account/token/refresh/`,
        {},
        { withCredentials: true },
      );

      return api(request);
    }

    return Promise.reject(error);
  },
);

export default api;
