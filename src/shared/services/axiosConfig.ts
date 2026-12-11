import axios, { type AxiosInstance } from "axios";

import { BASE_URL } from "@/shared/utils/constants";
import { getAccessToken } from "@/shared/utils/storage";

const Axios: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

Axios.interceptors.request.use(
  (config) => {
    const token = getAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error),
);

export default Axios;
