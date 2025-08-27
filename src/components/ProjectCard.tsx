import React from 'react';
import {
  EllipsisVerticalIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  ArchiveBoxIcon,
  PencilIcon,
  TrashIcon
} from '@heroicons/react/24/outline';
import type { Project } from '../types';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
  onEdit: () => void;
  onArchive: () => void;
  onDelete: () => void;
}

const getProjectColorClasses = (color: string) => {
  const colorMap: Record<string, { bg: string; text: string; border: string; light: string }> = {
    blue: { bg: 'bg-blue-500', text: 'text-blue-600', border: 'border-blue-200', light: 'bg-blue-50' },
    green: { bg: 'bg-green-500', text: 'text-green-600', border: 'border-green-200', light: 'bg-green-50' },
    yellow: { bg: 'bg-yellow-500', text: 'text-yellow-600', border: 'border-yellow-200', light: 'bg-yellow-50' },
    red: { bg: 'bg-red-500', text: 'text-red-600', border: 'border-red-200', light: 'bg-red-50' },
    purple: { bg: 'bg-purple-500', text: 'text-purple-600', border: 'border-purple-200', light: 'bg-purple-50' },
    pink: { bg: 'bg-pink-500', text: 'text-pink-600', border: 'border-pink-200', light: 'bg-pink-50' },
    indigo: { bg: 'bg-indigo-500', text: 'text-indigo-600', border: 'border-indigo-200', light: 'bg-indigo-50' },
    gray: { bg: 'bg-gray-500', text: 'text-gray-600', border: 'border-gray-200', light: 'bg-gray-50' }
  };
  return colorMap[color] || colorMap.blue;
};

export const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  onClick,
  onEdit,
  onArchive,
  onDelete
}) => {
  const [showDropdown, setShowDropdown] = React.useState(false);
  const colorClasses = getProjectColorClasses(project.color || 'blue');

  const getProjectProgress = () => {
    if (project.tasks.length === 0) return 0;
    const completedTasks = project.tasks.filter(task => task.completed).length;
    return Math.round((completedTasks / project.tasks.length) * 100);
  };

  const getPendingTasksCount = () => {
    return project.tasks.filter(task => !task.completed).length;
  };

  const getOverdueTasksCount = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return project.tasks.filter(task =>
      !task.completed &&
      task.dueDate &&
      task.dueDate < today
    ).length;
  };

  const formatDate = (date: Date | string) => {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat('es-ES', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    }).format(dateObj);
  };

  const handleDropdownClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowDropdown(!showDropdown);
  };

  const handleActionClick = (e: React.MouseEvent, action: () => void) => {
    e.stopPropagation();
    action();
    setShowDropdown(false);
  };

  const progress = getProjectProgress();
  const pendingTasks = getPendingTasksCount();
  const overdueTasks = getOverdueTasksCount();

  return (
    <div className="relative">
      <div
        className={`bg-white rounded-lg shadow-sm border hover:shadow-md transition-all duration-200 cursor-pointer ${
          project.is_archived ? 'opacity-60' : ''
        } ${colorClasses.border}`}
        onClick={onClick}
      >
        {/* Header with color indicator */}
        <div className={`h-2 rounded-t-lg ${colorClasses.bg}`}></div>

        <div className="p-6">
          {/* Title and Menu */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-2">
                {project.name}
              </h3>
              {project.description && (
                <p className="text-sm text-gray-600 line-clamp-2">
                  {project.description}
                </p>
              )}
            </div>

            <div className="relative ml-2">
              <button
                onClick={handleDropdownClick}
                className="p-1 text-gray-400 hover:text-gray-600 rounded transition-colors"
              >
                <EllipsisVerticalIcon className="h-5 w-5" />
              </button>

              {showDropdown && (
                <div className="absolute right-0 top-8 mt-1 w-48 bg-white rounded-md shadow-lg border border-gray-200 z-10">
                  <div className="py-1">
                    <button
                      onClick={(e) => handleActionClick(e, onEdit)}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <PencilIcon className="h-4 w-4 mr-3" />
                      Editar
                    </button>
                    <button
                      onClick={(e) => handleActionClick(e, onArchive)}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <ArchiveBoxIcon className="h-4 w-4 mr-3" />
                      {project.is_archived ? 'Desarchivar' : 'Archivar'}
                    </button>
                    <hr className="my-1 border-gray-100" />
                    <button
                      onClick={(e) => handleActionClick(e, onDelete)}
                      className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                    >
                      <TrashIcon className="h-4 w-4 mr-3" />
                      Eliminar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Progress Bar */}
          {project.tasks.length > 0 && (
            <div className="mb-4">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                <span>Progreso</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${colorClasses.bg}`}
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>
          )}

          {/* Stats */}
          <div className="space-y-2">
            {/* Tasks Summary */}
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1 text-gray-600">
                  <CheckCircleIcon className="h-4 w-4" />
                  <span>{project.tasks.filter(t => t.completed).length}</span>
                </div>

                {pendingTasks > 0 && (
                  <div className="flex items-center space-x-1 text-blue-600">
                    <ClockIcon className="h-4 w-4" />
                    <span>{pendingTasks}</span>
                  </div>
                )}

                {overdueTasks > 0 && (
                  <div className="flex items-center space-x-1 text-red-600">
                    <ClockIcon className="h-4 w-4" />
                    <span className="font-medium">{overdueTasks} vencidas</span>
                  </div>
                )}
              </div>

              <div className="text-xs text-gray-500">
                {project.tasks.length} tareas
              </div>
            </div>

            {/* Last Updated */}
            <div className="flex items-center justify-between text-xs text-gray-500">
              <div className="flex items-center space-x-1">
                <CalendarIcon className="h-3 w-3" />
                <span>Actualizado {formatDate(project.updated_at)}</span>
              </div>

              {project.is_archived && (
                <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Archivado
                </span>
              )}
            </div>
          </div>

          {/* Quick Actions for pending tasks */}
          {!project.is_archived && pendingTasks === 0 && project.tasks.length > 0 && (
            <div className={`mt-3 p-2 rounded-md ${colorClasses.light} ${colorClasses.border} border`}>
              <div className="flex items-center space-x-2">
                <CheckCircleIcon className={`h-4 w-4 ${colorClasses.text}`} />
                <span className={`text-xs font-medium ${colorClasses.text}`}>
                  ¡Proyecto completado!
                </span>
              </div>
            </div>
          )}

          {!project.is_archived && project.tasks.length === 0 && (
            <div className="mt-3 p-2 rounded-md bg-gray-50 border border-gray-200">
              <span className="text-xs text-gray-600">
                Sin tareas • Haz clic para agregar
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Click outside to close dropdown */}
      {showDropdown && (
        <div
          className="fixed inset-0 z-0"
          onClick={() => setShowDropdown(false)}
        />
      )}
    </div>
  );
};
