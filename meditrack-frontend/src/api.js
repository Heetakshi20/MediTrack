import axios from 'axios';

// Create an Axios instance pointing to your backend
const API = axios.create({
    baseURL: 'http://localhost:5000/api/v1',
});

// This "Interceptor" automatically attaches your JWT token to every request
API.interceptors.request.use((req) => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
        const { token } = JSON.parse(userInfo);
        req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
});

export default API;