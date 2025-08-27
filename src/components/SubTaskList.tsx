import React from 'react';
import { CheckIcon as CheckIconSolid } from '@heroicons/react/24/solid';
import type { SubTask } from '../types';

interface SubTaskListProps {
  subTasks: SubTask[];
  onToggleSubTask: (subTaskId: string) => void;
  showCompleted?: boolean;
  compact?: boolean;
}

export const SubTaskList: React.FC<SubTaskListProps> = ({ 
  subTasks, 
  onToggleSubTask, 
  showCompleted = true,
  compact = false 
}) => {
  const filteredSubTasks = showCompleted 
    ? subTasks 
    : subTasks.filter(subTask => !subTask.completed);

  if (subTasks.length === 0) {
    return (
      <div className={`text-center py-${compact ? '2' : '4'} text-gray-500 text-${compact ? 'xs' : 'sm'}`}>
        No hay subtareas
      </div>
    );
  }

  const completedCount = subTasks.filter(st => st.completed).length;
  const totalCount = subTasks.length;
  const progressPercentage = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-2">
      {/* Progress Summary */}
      {!compact && (
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <span>Progreso de subtareas</span>
          <span>{completedCount}/{totalCount} ({progressPercentage}%)</span>
        </div>
      )}
      
      {/* Progress Bar */}
      {!compact && totalCount > 0 && (
        <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
          <div 
            className="bg-indigo-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      )}

      {/* SubTasks List */}
      <div className={`space-y-${compact ? '1' : '2'}`}>
        {filteredSubTasks.map((subTask) => (
          <div 
            key={subTask.id} 
            className={`flex items-center space-x-3 ${compact ? 'py-1' : 'py-2'} px-2 rounded hover:bg-gray-50 transition-colors`}
          >
            <button
              onClick={() => onToggleSubTask(subTask.id)}
              className={`flex items-center justify-center ${compact ? 'w-4 h-4' : 'w-5 h-5'} rounded border-2 transition-colors ${
                subTask.completed
                  ? 'bg-green-500 border-green-500 text-white'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              {subTask.completed && (
                <CheckIconSolid className={`${compact ? 'h-2.5 w-2.5' : 'h-3 w-3'}`} />
              )}
            </button>
            
            <span 
              className={`flex-1 ${compact ? 'text-xs' : 'text-sm'} ${
                subTask.completed 
                  ? 'line-through text-gray-500' 
                  : 'text-gray-700'
              } transition-colors`}
            >
              {subTask.title}
            </span>
            
            {/* Completion Status Badge */}
            {!compact && (
              <span 
                className={`px-2 py-1 rounded-full text-xs font-medium ${
                  subTask.completed 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {subTask.completed ? 'Completada' : 'Pendiente'}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* Summary Stats */}
      {compact && totalCount > 0 && (
        <div className="flex items-center justify-between text-xs text-gray-500 pt-1 border-t border-gray-100">
          <span>{completedCount} de {totalCount} completadas</span>
          <span className={`px-1.5 py-0.5 rounded text-xs ${
            progressPercentage === 100 
              ? 'bg-green-100 text-green-700' 
              : progressPercentage > 50 
                ? 'bg-yellow-100 text-yellow-700'
                : 'bg-gray-100 text-gray-600'
          }`}>
            {progressPercentage}%
          </span>
        </div>
      )}

      {/* Quick Actions */}
      {!compact && totalCount > 0 && completedCount < totalCount && (
        <div className="pt-2 border-t border-gray-100">
          <button
            onClick={() => {
              subTasks
                .filter(st => !st.completed)
                .forEach(st => onToggleSubTask(st.id));
            }}
            className="text-xs text-indigo-600 hover:text-indigo-800 font-medium"
          >
            Completar todas las pendientes
          </button>
        </div>
      )}
    </div>
  );
};
