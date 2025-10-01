"use server";
import { AemHost } from "@/utils/constant";
import axios from "axios";

const aemInstance = () => {
  const axiosInstance = axios.create({
    baseURL: AemHost,
  });

  // Add request interceptor to apply middleware logic
  axiosInstance.interceptors.request.use(
    (config) => {
      if (config.headers) {
        const forwardedHost = config.headers["x-forwarded-host"];

        // Sanitize 'x-forwarded-host' to keep only the first host
        if (forwardedHost) {
          const sanitizedHost = forwardedHost.split(",")[0].trim();
          config.headers["x-forwarded-host"] = sanitizedHost; // Set the sanitized value
        }
      }
      return config;
    },
    (error) => {
      return Promise.reject(new Error(`Request setup error: ${error.message}`));
    }
  );

  // Add response interceptor to handle errors
  axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response) {
        const { status, data } = error.response;
        return Promise.reject(
          new Error(`API Error: ${status} - ${JSON.stringify(data)}`)
        );
      } else if (error.request) {
        console.log("No response received:", error.request);
        return Promise.reject(new Error("No response received from the API."));
      } else {
        console.log("Request setup error:", error.message);
        return Promise.reject(
          new Error(`Request setup error: ${error.message}`)
        );
      }
    }
  );

  return axiosInstance;
};

export default aemInstance;
