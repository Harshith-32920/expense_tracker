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
        if (error.response.status === 401) {
            //redirect to login page 
            window.location.href = '/login';
        } else if (error.response.status === 500) {
            toast.error('Internal server error please try again later');
        } else if (error.code === 'ECONNABORATED'){
            console.error('Request Timed Out');
        }
        return Promise.reject(error);
    }
);

export default axiosInstance;









