import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";
import { isProtectedPath } from "./routes";

export interface ApiErrorResponse {
  success?: boolean;
  message?: string;
  errors?: Array<{
    field: string;
    message: string;
  }>;
}

export class ApiError extends Error {
  statusCode: number;
  errors?: Array<{ field: string; message: string }>;

  constructor(
    message: string,
    statusCode: number = 500,
    errors?: Array<{ field: string; message: string }>
  ) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.errors = errors;
  }
}

// In the browser, use relative "/api" so requests flow through Next.js proxy rewrite,
// converting backend cross-site cookies into first-party cookies for the frontend domain.
const baseURL =
  typeof window !== "undefined"
    ? "/api"
    : process.env.NEXT_PUBLIC_API_URL ||
      process.env.BACKEND_URL ||
      "http://localhost:7000/api";

export const apiClient = axios.create({
  baseURL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

let isRefreshing = false;
let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (reason?: unknown) => void;
}> = [];

const processQueue = (error: unknown) => {
  failedQueue.forEach((promise) => {
    if (error) {
      promise.reject(error);
    } else {
      promise.resolve();
    }
  });
  failedQueue = [];
};

// Request interceptor
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor: silent refresh on 401 with concurrency queuing
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError<ApiErrorResponse>) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & {
      _retry?: boolean;
    };

    const status = error.response?.status;
    const errorData = error.response?.data;
    const errorMessage =
      errorData?.message ||
      (errorData?.errors && errorData.errors.length > 0
        ? errorData.errors[0].message
        : null) ||
      error.message ||
      "An unexpected error occurred";

    // Handle token refresh on 401, avoiding auth endpoints
    const requestUrl = originalRequest?.url || "";
    const isAuthRoute =
      requestUrl.includes("/auth/login") ||
      requestUrl.includes("/auth/register") ||
      requestUrl.includes("/auth/refresh-token") ||
      requestUrl.includes("/auth/otp-verify") ||
      requestUrl.includes("/auth/resend-otp") ||
      requestUrl.includes("/auth/forgot-password") ||
      requestUrl.includes("/auth/verify-forgot-otp") ||
      requestUrl.includes("/auth/reset-password") ||
      requestUrl.includes("/auth/logout");

    if (status === 401 && !originalRequest?._retry && !isAuthRoute) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => apiClient(originalRequest))
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        await apiClient.post("/auth/refresh-token");
        processQueue(null);
        return apiClient(originalRequest);
      } catch (refreshErr) {
        processQueue(refreshErr);

        if (typeof window !== "undefined") {
          const currentPath = window.location.pathname;
          if (isProtectedPath(currentPath)) {
            const target = `${currentPath}${window.location.search}`;
            window.location.href = `/login?redirect=${encodeURIComponent(target)}`;
          }
        }

        return Promise.reject(
          new ApiError("Session expired. Please log in again.", 401)
        );
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(
      new ApiError(errorMessage, status || 500, errorData?.errors)
    );
  }
);

export default apiClient;
