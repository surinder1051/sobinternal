'use server'
import axios, { AxiosError } from 'axios';

const productsAxiosInstance = () => {
const axiosInstance = axios.create({
    baseURL: process.env.NEXT_PUBLIC_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

axiosInstance.interceptors.response.use(
    async (response: any) => {
        return response;
    },
    async (error: AxiosError) => {
        if (error.response && error.response.status === 401) {
            return Promise.reject(new Error("No response."));

        }
        return Promise.reject(error);
    }
)
return axiosInstance;
}

export default productsAxiosInstance;