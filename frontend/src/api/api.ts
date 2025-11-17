import axios from "axios";

import { BACKEND_HOST } from "@/config/config";

export const Api = axios.create({ baseURL: `${BACKEND_HOST}` });

Api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token && config.headers) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
