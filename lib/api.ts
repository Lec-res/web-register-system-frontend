import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// 请求拦截器
api.interceptors.request.use(
    (config) => {
        // 可以在这里添加认证token
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 响应拦截器
api.interceptors.response.use(
    (response) => {
        return response.data;
    },
    (error) => {
        console.error('API Error:', error);
        return Promise.reject(error);
    }
);

export interface User {
    id: number;
    username: string;
    password?: string;
    role: 'USER' | 'ADMIN';
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface RegisterRequest {
    username: string;
    password: string;
    role: 'USER' | 'ADMIN';
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export const userAPI = {
    login: (credentials: LoginRequest): Promise<ApiResponse<User>> =>
        api.post('/users/login', credentials),

    register: (userData: RegisterRequest): Promise<ApiResponse<User>> =>
        api.post('/users/register', userData),

    getAllUsers: (): Promise<ApiResponse<User[]>> =>
        api.get('/users'),

    updateUser: (id: number, userData: Partial<User>): Promise<ApiResponse<User>> =>
        api.put(`/users/${id}`, userData),

    deleteUser: (id: number): Promise<ApiResponse<void>> =>
        api.delete(`/users/${id}`),
};

export default api;