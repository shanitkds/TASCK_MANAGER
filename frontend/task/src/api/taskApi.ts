import api from "./api";

export interface Task {
  id: number;
  title: string;
  description: string;
  is_completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface CreateTaskData {
  title: string;
  description?: string;
  is_completed?: boolean;
}

export type UpdateTaskData = Partial<CreateTaskData>;

export const taskApi = {
  async getAll(): Promise<Task[]> {
    const response = await api.get<Task[]>("/tasks/");
    return response.data;
  },

  async getById(id: number): Promise<Task> {
    const response = await api.get<Task>(`/tasks/${id}/`);
    return response.data;
  },

  async create(data: CreateTaskData): Promise<Task> {
    const response = await api.post<Task>("/tasks/", data);
    return response.data;
  },

  async update(id: number, data: UpdateTaskData): Promise<Task> {
    const response = await api.patch<Task>(`/tasks/${id}/`, data);
    return response.data;
  },

  async remove(id: number): Promise<void> {
    await api.delete(`/tasks/${id}/`);
  },
};

export default taskApi;
