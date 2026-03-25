import axios from 'axios';
import { AuthResponse, Post, PostsResponse, Comment, Category } from '../types';

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor: attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  register: (data: { username: string; email: string; password: string; role: string }) =>
    api.post<AuthResponse>('/auth/register', data),
  login: (data: { email: string; password: string }) =>
    api.post<AuthResponse>('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

// Posts API
export const postsApi = {
  getAll: (params?: { page?: number; limit?: number; category?: string; search?: string }) =>
    api.get<PostsResponse>('/posts', { params }),
  getById: (id: string) => api.get<Post>(`/posts/${id}`),
  create: (data: { title: string; content: string; category: string; tags?: string[] }) =>
    api.post<Post>('/posts', data),
  update: (id: string, data: Partial<{ title: string; content: string; category: string; tags: string[] }>) =>
    api.put<Post>(`/posts/${id}`, data),
  delete: (id: string) => api.delete(`/posts/${id}`),
};

// Comments API
export const commentsApi = {
  getByPost: (postId: string) => api.get<Comment[]>(`/comments/post/${postId}`),
  create: (postId: string, data: { content: string }) =>
    api.post<Comment>(`/comments/post/${postId}`, data),
  delete: (id: string) => api.delete(`/comments/${id}`),
};

// Categories API
export const categoriesApi = {
  getAll: () => api.get<Category[]>('/categories'),
  getBySlug: (slug: string) => api.get<Category>(`/categories/${slug}`),
};

export default api;
