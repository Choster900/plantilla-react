import axios from 'axios';

const API_BASE_URL = 'http://localhost:3000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle responses and errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export interface ApiList {
  id: string;
  owner_id: string;
  name: string;
  description: string;
  is_archived: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateListRequest {
  name: string;
  description?: string;
  is_archived?: boolean;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  count?: number;
}

export const listService = {
  // Get all lists
  getLists: async (): Promise<ApiResponse<ApiList[]>> => {
    const response = await api.get('/lists');
    return response.data;
  },

  // Create a new list
  createList: async (listData: CreateListRequest): Promise<ApiResponse<ApiList>> => {
    const response = await api.post('/lists', listData);
    return response.data;
  },

  // Update a list
  updateList: async (id: string, listData: Partial<CreateListRequest>): Promise<ApiResponse<ApiList>> => {
    const response = await api.put(`/lists/${id}`, listData);
    return response.data;
  },

  // Delete a list
  deleteList: async (id: string): Promise<ApiResponse<void>> => {
    const response = await api.delete(`/lists/${id}`);
    return response.data;
  },

  // Archive/Unarchive a list
  toggleArchiveList: async (id: string, is_archived: boolean): Promise<ApiResponse<ApiList>> => {
    const response = await api.patch(`/lists/${id}`, { is_archived });
    return response.data;
  }
};
