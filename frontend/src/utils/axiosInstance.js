import axios from 'axios';
import { API_BASE_URL } from './apiPaths';
import { toast } from 'react-toastify';

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

//request interceptor
axiosInstance.interceptors.request.use(
    (config) => {
        const accessToken = localStorage.getItem('token');
        if (accessToken) {
            config.headers.Authorization = `Bearer ${accessToken}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

//response interceptor
axiosInstance.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        const status = error?.response?.status;
        if (status === 401) {
            window.location.href = '/login';
        } else if (status === 500) {
            toast.error('Internal server error please try again later');
        } else if (error.code === 'ECONNABORATED' || error.message?.includes('Network Error')){
            console.error('Request Timed Out or Network Error');
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;









