import React, { useState } from 'react';
import {
  ArrowLeftIcon,
  PlusIcon,
  ClockIcon,
  EllipsisVerticalIcon
} from '@heroicons/react/24/outline';
import { CheckIcon as CheckIconSolid } from '@heroicons/react/24/solid';
import type { Project, Task } from '../types';
import { TaskModal } from './TaskModal';
import { SubTaskList } from './SubTaskList';interface ProjectViewProps {
  project: Project;
  onBack: () => void;
  onUpdateProject: (project: Project) => void;
}

const priorityConfig = {
  low: { label: 'Baja', color: 'text-green-600 bg-green-100 border-green-200' },
  medium: { label: 'Media', color: 'text-yellow-600 bg-yellow-100 border-yellow-200' },
  high: { label: 'Alta', color: 'text-red-600 bg-red-100 border-red-200' }
};

const getProjectColorClasses = (color: string) => {
  const colorMap: Record<string, { bg: string; text: string; border: string }> = {
    blue: { bg: 'bg-blue-500', text: 'text-blue-600', border: 'border-blue-200' },
    green: { bg: 'bg-green-500', text: 'text-green-600', border: 'border-green-200' },
    yellow: { bg: 'bg-yellow-500', text: 'text-yellow-600', border: 'border-yellow-200' },
    red: { bg: 'bg-red-500', text: 'text-red-600', border: 'border-red-200' },
    purple: { bg: 'bg-purple-500', text: 'text-purple-600', border: 'border-purple-200' },
    pink: { bg: 'bg-pink-500', text: 'text-pink-600', border: 'border-pink-200' },
    indigo: { bg: 'bg-indigo-500', text: 'text-indigo-600', border: 'border-indigo-200' },
    gray: { bg: 'bg-gray-500', text: 'text-gray-600', border: 'border-gray-200' }
  };
  return colorMap[color] || colorMap.blue;
};

export const ProjectView: React.FC<ProjectViewProps> = ({ project, onBack, onUpdateProject }) => {
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [filter, setFilter] = useState<'all' | 'pending' | 'completed'>('all');

  const colorClasses = getProjectColorClasses(project.color || 'blue');

  const handleTaskSave = (savedTask: Task) => {
    const updatedProject = {
      ...project,
      tasks: selectedTask
        ? project.tasks.map(task => task.id === savedTask.id ? savedTask : task)
        : [...project.tasks, savedTask],
      updatedAt: new Date()
    };
    onUpdateProject(updatedProject);
    setSelectedTask(null);
  };

  const handleTaskDelete = () => {
    if (selectedTask) {
      const updatedProject = {
        ...project,
        tasks: project.tasks.filter(task => task.id !== selectedTask.id),
        updatedAt: new Date()
      };
      onUpdateProject(updatedProject);
      setSelectedTask(null);
    }
  };

  const toggleTaskCompletion = (taskId: string) => {
    const updatedProject = {
      ...project,
      tasks: project.tasks.map(task =>
        task.id === taskId ? { ...task, completed: !task.completed, updatedAt: new Date() } : task
      ),
      updatedAt: new Date()
    };
    onUpdateProject(updatedProject);
  };

  const toggleSubTaskCompletion = (taskId: string, subTaskId: string) => {
    const updatedProject = {
      ...project,
      tasks: project.tasks.map(task =>
        task.id === taskId
          ? {
              ...task,
              subTasks: task.subTasks.map(subTask =>
                subTask.id === subTaskId
                  ? { ...subTask, completed: !subTask.completed, updatedAt: new Date() }
                  : subTask
              ),
              updatedAt: new Date()
            }
          : task
      ),
      updatedAt: new Date()
    };
    onUpdateProject(updatedProject);
  };

  const openTaskModal = (task?: Task) => {
    setSelectedTask(task || null);
    setIsTaskModalOpen(true);
  };

  const closeTaskModal = () => {
    setIsTaskModalOpen(false);
    setSelectedTask(null);
  };

  const filteredTasks = project.tasks.filter(task => {
    switch (filter) {
      case 'pending':
        return !task.completed;
      case 'completed':
        return task.completed;
      default:
        return true;
    }
  });

  const getProjectProgress = () => {
    if (project.tasks.length === 0) return 0;
    const completedTasks = project.tasks.filter(task => task.completed).length;
    return Math.round((completedTasks / project.tasks.length) * 100);
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(date);
  };

  const isOverdue = (date: Date) => {
    return date < new Date() && date.toDateString() !== new Date().toDateString();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={onBack}
                className="inline-flex items-center p-2 border border-transparent rounded-md text-gray-400 hover:text-gray-600 hover:bg-gray-100"
              >
                <ArrowLeftIcon className="h-5 w-5" />
              </button>

              <div className="flex items-center space-x-3">
                <div className={`w-4 h-4 rounded-full ${colorClasses.bg}`}></div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{project.name}</h1>
                  {project.description && (
                    <p className="text-sm text-gray-500 mt-1">{project.description}</p>
                  )}
                </div>
              </div>
            </div>

            <button
              onClick={() => openTaskModal()}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <PlusIcon className="h-4 w-4 mr-2" />
              Nueva Tarea
            </button>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-sm text-gray-600 mb-2">
              <span>Progreso del proyecto</span>
              <span>{getProjectProgress()}% completado</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className={`h-2 rounded-full ${colorClasses.bg}`}
                style={{ width: `${getProjectProgress()}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            {[
              { key: 'all', label: 'Todas' },
              { key: 'pending', label: 'Pendientes' },
              { key: 'completed', label: 'Completadas' }
            ].map(({ key, label }) => (
              <button
                key={key}
                onClick={() => setFilter(key as any)}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  filter === key
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="text-sm text-gray-500">
            {filteredTasks.length} de {project.tasks.length} tareas
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="text-center py-12">
              <ClockIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">
                {filter === 'all' ? 'No hay tareas' : `No hay tareas ${filter === 'pending' ? 'pendientes' : 'completadas'}`}
              </h3>
              <p className="mt-1 text-sm text-gray-500">
                {filter === 'all' ? 'Comienza creando una nueva tarea.' : ''}
              </p>
              {filter === 'all' && (
                <div className="mt-6">
                  <button
                    onClick={() => openTaskModal()}
                    className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                  >
                    <PlusIcon className="h-4 w-4 mr-2" />
                    Nueva Tarea
                  </button>
                </div>
              )}
            </div>
          ) : (
            filteredTasks.map((task) => (
              <div
                key={task.id}
                className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow ${
                  task.completed ? 'opacity-75' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-3 flex-1">
                    <button
                      onClick={() => toggleTaskCompletion(task.id)}
                      className={`flex items-center justify-center w-6 h-6 rounded border-2 transition-colors ${
                        task.completed
                          ? `${colorClasses.bg} border-transparent text-white`
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      {task.completed && <CheckIconSolid className="h-4 w-4" />}
                    </button>

                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className={`text-lg font-medium ${
                          task.completed ? 'line-through text-gray-500' : 'text-gray-900'
                        }`}>
                          {task.title}
                        </h3>

                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${priorityConfig[task.priority].color}`}>
                          {priorityConfig[task.priority].label}
                        </span>

                        {task.dueDate && (
                          <div className={`flex items-center space-x-1 text-xs ${
                            isOverdue(task.dueDate) ? 'text-red-600' : 'text-gray-500'
                          }`}>
                            <ClockIcon className="h-3 w-3" />
                            <span>{formatDate(task.dueDate)}</span>
                          </div>
                        )}
                      </div>

                      {task.description && (
                        <p className={`text-sm mb-3 ${
                          task.completed ? 'text-gray-400' : 'text-gray-600'
                        }`}>
                          {task.description}
                        </p>
                      )}

                      {/* Subtasks */}
                      {task.subTasks.length > 0 && (
                        <div className="mt-3">
                          <SubTaskList
                            subTasks={task.subTasks}
                            onToggleSubTask={(subTaskId) => toggleSubTaskCompletion(task.id, subTaskId)}
                            compact={true}
                          />
                        </div>
                      )}
                    </div>
                  </div>

                  <button
                    onClick={() => openTaskModal(task)}
                    className="text-gray-400 hover:text-gray-600 p-1"
                  >
                    <EllipsisVerticalIcon className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Task Modal */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={closeTaskModal}
        onSave={handleTaskSave}
        onDelete={selectedTask ? handleTaskDelete : undefined}
        task={selectedTask}
      />
    </div>
  );
};
