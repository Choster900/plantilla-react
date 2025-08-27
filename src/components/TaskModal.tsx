import React, { useState, useEffect } from 'react';
import { XMarkIcon, PlusIcon, TrashIcon, CheckIcon } from '@heroicons/react/24/outline';
import type { Task, TaskPriority } from '../types';

interface TaskModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  onDelete?: () => void;
  task?: Task | null;
}

const priorityOptions: { value: TaskPriority; label: string; class: string }[] = [
  { value: 'low', label: 'Baja', class: 'text-green-600 bg-green-100 border-green-200' },
  { value: 'medium', label: 'Media', class: 'text-yellow-600 bg-yellow-100 border-yellow-200' },
  { value: 'high', label: 'Alta', class: 'text-red-600 bg-red-100 border-red-200' },
];

export const TaskModal: React.FC<TaskModalProps> = ({
  isOpen,
  onClose,
  onSave,
  onDelete,
  task
}) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium' as TaskPriority,
    dueDate: '',
    subTasks: [] as { title: string; completed: boolean; tempId: string }[]
  });

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || '',
        priority: task.priority,
        dueDate: task.dueDate ? task.dueDate.toISOString().split('T')[0] : '',
        subTasks: task.subTasks.map((subTask, index) => ({
          title: subTask.title,
          completed: subTask.completed,
          tempId: subTask.id || `temp-${index}`
        }))
      });
    } else {
      setFormData({
        title: '',
        description: '',
        priority: 'medium',
        dueDate: '',
        subTasks: []
      });
    }
  }, [task, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) return;

    const now = new Date();

    const savedTask: Task = {
      id: task?.id || Date.now().toString(),
      title: formData.title,
      description: formData.description,
      completed: task?.completed || false,
      priority: formData.priority,
      dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined,
      subTasks: formData.subTasks.map((subTask, index) => ({
        id: task?.subTasks.find(st => st.title === subTask.title)?.id || `${Date.now()}-${index}`,
        title: subTask.title,
        completed: subTask.completed,
        createdAt: task?.subTasks.find(st => st.title === subTask.title)?.createdAt || now,
        updatedAt: now
      })),
      createdAt: task?.createdAt || now,
      updatedAt: now
    };

    onSave(savedTask);
    onClose();
  };

  const addSubTask = () => {
    setFormData(prev => ({
      ...prev,
      subTasks: [...prev.subTasks, {
        title: '',
        completed: false,
        tempId: `temp-${Date.now()}`
      }]
    }));
  };

  const removeSubTask = (tempId: string) => {
    setFormData(prev => ({
      ...prev,
      subTasks: prev.subTasks.filter(subTask => subTask.tempId !== tempId)
    }));
  };

  const updateSubTask = (tempId: string, field: 'title' | 'completed', value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      subTasks: prev.subTasks.map(subTask =>
        subTask.tempId === tempId ? { ...subTask, [field]: value } : subTask
      )
    }));
  };

  const getPriorityStyle = (priority: TaskPriority) => {
    return priorityOptions.find(p => p.value === priority)?.class || '';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-2xl shadow-lg rounded-md bg-white">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">
            {task ? 'Editar Tarea' : 'Nueva Tarea'}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Título */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Título de la tarea *
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="¿Qué necesitas hacer?"
              required
            />
          </div>

          {/* Descripción */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Descripción
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="Detalles adicionales sobre la tarea..."
            />
          </div>

          {/* Prioridad y Fecha de vencimiento */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Prioridad
              </label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData(prev => ({ ...prev, priority: e.target.value as TaskPriority }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              >
                {priorityOptions.map((priority) => (
                  <option key={priority.value} value={priority.value}>
                    {priority.label}
                  </option>
                ))}
              </select>
              <div className={`mt-2 px-2 py-1 rounded text-xs inline-block ${getPriorityStyle(formData.priority)}`}>
                Prioridad {priorityOptions.find(p => p.value === formData.priority)?.label}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Fecha de vencimiento
              </label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Subtareas */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-sm font-medium text-gray-900">Subtareas</h4>
              <button
                type="button"
                onClick={addSubTask}
                className="inline-flex items-center px-3 py-1 border border-transparent text-xs font-medium rounded text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <PlusIcon className="h-3 w-3 mr-1" />
                Agregar
              </button>
            </div>

            <div className="space-y-2">
              {formData.subTasks.map((subTask) => (
                <div key={subTask.tempId} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-md">
                  <button
                    type="button"
                    onClick={() => updateSubTask(subTask.tempId, 'completed', !subTask.completed)}
                    className={`flex items-center justify-center w-5 h-5 rounded border-2 ${
                      subTask.completed
                        ? 'bg-green-500 border-green-500 text-white'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    {subTask.completed && <CheckIcon className="h-3 w-3" />}
                  </button>

                  <input
                    type="text"
                    value={subTask.title}
                    onChange={(e) => updateSubTask(subTask.tempId, 'title', e.target.value)}
                    className={`flex-1 px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 ${
                      subTask.completed ? 'line-through text-gray-500 bg-gray-100' : ''
                    }`}
                    placeholder="Título de la subtarea"
                  />

                  <button
                    type="button"
                    onClick={() => removeSubTask(subTask.tempId)}
                    className="text-red-400 hover:text-red-600"
                  >
                    <TrashIcon className="h-4 w-4" />
                  </button>
                </div>
              ))}

              {formData.subTasks.length === 0 && (
                <p className="text-sm text-gray-500 text-center py-4">
                  No hay subtareas. Haz clic en "Agregar" para crear una.
                </p>
              )}
            </div>
          </div>

          {/* Estado de la tarea (solo si está editando) */}
          {task && (
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900">Estado de la tarea</h4>
                  <p className="text-sm text-gray-500">
                    {task.completed ? 'Completada' : 'Pendiente'}
                  </p>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                  task.completed ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {task.completed ? 'Completada' : 'En progreso'}
                </div>
              </div>
            </div>
          )}

          {/* Botones */}
          <div className="flex justify-between pt-6 border-t border-gray-200">
            <div>
              {task && onDelete && (
                <button
                  type="button"
                  onClick={() => {
                    if (window.confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
                      onDelete();
                      onClose();
                    }
                  }}
                  className="px-4 py-2 border border-red-300 rounded-md text-sm font-medium text-red-700 hover:bg-red-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                >
                  Eliminar Tarea
                </button>
              )}
            </div>

            <div className="flex space-x-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={!formData.title.trim()}
                className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-300 disabled:cursor-not-allowed"
              >
                {task ? 'Actualizar' : 'Crear'} Tarea
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
