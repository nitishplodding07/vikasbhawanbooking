import axios, { type AxiosError, type AxiosResponse } from "axios";
import { getCookie, clearCookies } from "../utils/cookies";
import { API_URL } from "../lib/config";
import { clearSession, getSession } from "./session";

// Create axios instance
export const api = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 20000,
});

api.interceptors.request.use(
  (config) => {
    const token = getCookie() || getSession()
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    console.error("Request Error:", error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      clearCookies();
      clearSession()
    }

    if (error.response?.status === 403) {
      console.error("Access forbidden");
    }

    if (
      typeof error.response?.status === "number" &&
      error.response.status >= 500
    ) {
      console.error("Server error occurred");
    }

    return Promise.reject(error);
  }
);

export class ApiError extends Error {
  status: number;
  data: any;

  constructor(message: string, status: number, data?: any) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

export const handleApiError = (error: any): ApiError => {
  if (error.response) {
    const message =
      error.response.data?.message || error.response.data?.errors[0]?.msg;

    return new ApiError(message, error.response?.status, error.response?.data);
  } else if (error.request) {
    return new ApiError("Network error - no response received", 0);
  } else {
    return new ApiError(error.message, 0);
  }
};
