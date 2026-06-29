import axios from 'axios';
import type { User, NewsArticle, NewsListResponse, Category } from '../types';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
});

// AUTH
export const login = (email: string, password: string) =>
  api.post<User>('/auth/login', { email, password }).then(r => r.data);

export const logout = () => api.post('/auth/logout');

export const getMe = () => api.get<User>('/auth/me').then(r => r.data);

export const changePassword = (currentPassword: string, newPassword: string) =>
  api.put('/auth/change-password', { currentPassword, newPassword });

// CATEGORIES
export const getCategories = () => api.get<Category[]>('/categories').then(r => r.data);

export const createCategory = (name: string) =>
  api.post<Category>('/categories', { name }).then(r => r.data);

export const deleteCategory = (id: number) => api.delete(`/categories/${id}`);

// NEWS
export const getNews = (params?: {
  category?: string;
  breaking?: boolean;
  page?: number;
  limit?: number;
  search?: string; // Added optional search query parameter type definition
}) => api.get<NewsListResponse>('/news', { params }).then(r => r.data);

export const getBreakingNews = () =>
  api.get<NewsArticle[]>('/news/breaking').then(r => r.data);

export const getMyNews = () => api.get<NewsArticle[]>('/news/mine').then(r => r.data);

export const getNewsArticle = (id: string) =>
  api.get<NewsArticle>(`/news/${id}`).then(r => r.data);

export const createNews = (form: FormData) =>
  api.post<NewsArticle>('/news', form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then(r => r.data);

export const updateNews = (id: string, form: FormData) =>
  api.patch<NewsArticle>(`/news/${id}`, form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }).then(r => r.data);

export const toggleBreaking = (id: string, is_breaking: boolean) =>
  api.patch(`/news/${id}/breaking`, { is_breaking }).then(r => r.data);

export const deleteNews = (id: string) => api.delete(`/news/${id}`);

// 💡 FIXED: Converted to run safely through your standard unified Axios client instance
// If your backend returns an envelope wrapper array structure (NewsListResponse instead of raw NewsArticle[]),
// we parse out '.articles' fallback values appropriately inside the frontend page state listener.
export const searchNews = (query: string) =>
  api.get('/news', { params: { search: query } }).then(r => r.data);

// USERS (admin)
export const getReporters = () => api.get<User[]>('/users').then(r => r.data);

export const createReporter = (name: string, email: string) =>
  api.post<User>('/users', { name, email }).then(r => r.data);

export const terminateReporter = (id: string) => api.patch(`/users/${id}/terminate`);

export const reactivateReporter = (id: string) => api.patch(`/users/${id}/reactivate`);

export const deleteReporter = (id: string) => api.delete(`/users/${id}`);

export default api;