import axios from "axios";

const API_BASE_URL = "http://localhost:3000/api";

// Create a custom axios instance for API calls
const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Add request interceptor to include auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateTaskData {
  title: string;
  description?: string;
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  completed?: boolean;
}

export const taskApi = {
  getTasks: async (params?: {
    page?: number;
    limit?: number;
    search?: string;
    completed?: boolean;
  }): Promise<{ tasks: Task[]; total: number }> => {
    const response = await apiClient.get(`/tasks`, { params });
    return response.data.data;
  },

  getTask: async (id: string): Promise<Task> => {
    const response = await apiClient.get(`/tasks/${id}`);
    return response.data.data.task;
  },

  createTask: async (data: CreateTaskData): Promise<Task> => {
    const response = await apiClient.post(`/tasks`, data);
    return response.data.data.task;
  },

  updateTask: async (id: string, data: UpdateTaskData): Promise<Task> => {
    const response = await apiClient.put(`/tasks/${id}`, data);
    return response.data.data.task;
  },

  deleteTask: async (id: string): Promise<void> => {
    await apiClient.delete(`/tasks/${id}`);
  },
};

export const profileApi = {
  getProfile: async () => {
    const response = await apiClient.get(`/auth/profile`);
    return response.data.data.user;
  },

  updateProfile: async (data: { name?: string; email?: string }) => {
    const response = await apiClient.put(`/auth/profile`, data);
    return response.data.data.user;
  },
};
