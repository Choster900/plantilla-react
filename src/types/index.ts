export type ProjectStatus = 'active' | 'archived' | 'all';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: TaskPriority;
  dueDate?: Date;
  subTasks: SubTask[];
  createdAt: Date;
  updatedAt: Date;
}

export type ProjectColor = 'blue' | 'green' | 'yellow' | 'red' | 'purple' | 'pink' | 'indigo' | 'gray';

// API-compatible Project interface
export interface Project {
  id: string;
  owner_id?: string;
  name: string; // Changed from 'title' to match API
  description?: string;
  is_archived: boolean; // Changed from 'archived' to match API
  color?: ProjectColor; // Optional since API doesn't have it
  tasks: Task[];
  created_at: string; // Changed to string to match API
  updated_at: string; // Changed to string to match API
}

// Legacy interface for backward compatibility
export interface LegacyProject {
  id: string;
  title: string;
  description?: string;
  color: ProjectColor;
  archived: boolean;
  tasks: Task[];
  createdAt: Date;
  updatedAt: Date;
}

export interface ProjectFormData {
  name: string; // Changed from 'title'
  description?: string;
  color?: ProjectColor;
  tasks: TaskFormData[];
}

export interface TaskFormData {
  title: string;
  description?: string;
  priority: TaskPriority;
  dueDate?: Date;
  subTasks: SubTaskFormData[];
}

export interface SubTaskFormData {
  title: string;
}

// Utility functions to convert between API and UI formats
export const convertApiToProject = (apiList: any): Project => {
  return {
    id: apiList.id,
    owner_id: apiList.owner_id,
    name: apiList.name,
    description: apiList.description,
    is_archived: apiList.is_archived,
    color: 'blue', // Default color
    tasks: [], // Tasks will be loaded separately if needed
    created_at: apiList.created_at,
    updated_at: apiList.updated_at
  };
};

export const convertProjectToApi = (project: Project | ProjectFormData) => {
  return {
    name: project.name,
    description: project.description,
    is_archived: 'is_archived' in project ? project.is_archived : false
  };
};
