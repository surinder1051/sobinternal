import { banckendEncrypt } from "@/utils/encrypt";
import axios, { AxiosRequestConfig, AxiosResponse, AxiosError, Method } from "axios";

type ApiResponse<T = any> = {
  statusCode: number;
  message: string;
  data?: T;
  error?: string;
  status?:boolean;
};

type RequestConfig = AxiosRequestConfig & {
  params?: Record<string, string | number | boolean>;
};

const baseURL = process.env.NEXT_PUBLIC_BACKEND_URL || " ";
// Create axios instance
const apiClient = axios.create({
  baseURL,
  headers: { 
    "Content-Type": "application/json" , 
  },

});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    config.headers["x-firebase-key"] = banckendEncrypt({ time: Date.now() });
    config.headers.banner= process.env.NEST_PUBLIC_BANNER
    config.headers.platform= process.env.NEST_PUBLIC_PLATFORM
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => Promise.reject(error)
);

// Handle responses
const handleResponse = <T>(response: AxiosResponse): ApiResponse<T> => ({
  statusCode: response.status,
  message: response.data?.message || "success",
  data: response.data,
  status: true
});

// Handle errors
const handleError = (error: AxiosError): ApiResponse => {
  if (error.response) {
    return {
      statusCode: error.response.status,
      message: "Request failed",
      error: (error.response.data as any)?.message || error.message,
      status: false
    };
  }
  return {
    statusCode: 500,
    message: "Network error",
    error: error.message,
    status: false
  };
};
/**
 * Common request function
 * @param method HTTP method (GET, POST, PUT, DELETE, etc.)
 * @param url API endpoint
 * @param data Request body (optional)
 * @param headers Extra headers (optional)
 * @param config Other Axios config (params, timeout, etc.)
 */

export const request = async <T = any>(
  method: Method,
  url: string,
  data?: any,
  headers?: Record<string, string>,
  config?: RequestConfig
): Promise<ApiResponse<T>> => {
  try {
    const { userToken, ...decryptedData } = data || {};

    const token = userToken ||
      headers?.["x-api-token"] ||
      config?.headers?.["x-api-token"];

    const encryptedPayload = await banckendEncrypt(decryptedData);
    const response = await apiClient.request<T>({
      method,
      url,
      ...(method !== "GET" && encryptedPayload
        ? { data: { data: encryptedPayload } }
        : {}),
      headers: {
        ...(config?.headers || {}),
        ...(headers || {}),
        ...(token ? { "x-api-token": token } : {}),
      },
      ...config,
    });
    return handleResponse<T>(response);
  } catch (error) {
    return handleError(error as AxiosError);
  }
};
