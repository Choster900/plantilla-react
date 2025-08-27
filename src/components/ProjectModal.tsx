import React, { useState, useEffect } from 'react';
import { XMarkIcon, PlusIcon, TrashIcon, ChevronDownIcon, ChevronRightIcon } from '@heroicons/react/24/outline';
import type { Project, ProjectFormData, TaskFormData, ProjectColor, TaskPriority } from '../types';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (project: Project | ProjectFormData) => void;
  project?: Project | null;
}

const colorOptions: { value: ProjectColor; label: string; class: string }[] = [
  { value: 'blue', label: 'Azul', class: 'bg-blue-500' },
  { value: 'green', label: 'Verde', class: 'bg-green-500' },
  { value: 'yellow', label: 'Amarillo', class: 'bg-yellow-500' },
  { value: 'red', label: 'Rojo', class: 'bg-red-500' },
  { value: 'purple', label: 'Morado', class: 'bg-purple-500' },
  { value: 'pink', label: 'Rosa', class: 'bg-pink-500' },
  { value: 'indigo', label: 'Índigo', class: 'bg-indigo-500' },
  { value: 'gray', label: 'Gris', class: 'bg-gray-500' },
];

const priorityOptions: { value: TaskPriority; label: string; class: string }[] = [
  { value: 'low', label: 'Baja', class: 'text-green-600 bg-green-100' },
  { value: 'medium', label: 'Media', class: 'text-yellow-600 bg-yellow-100' },
  { value: 'high', label: 'Alta', class: 'text-red-600 bg-red-100' },
];

export const ProjectModal: React.FC<ProjectModalProps> = ({ isOpen, onClose, onSave, project }) => {
  const [formData, setFormData] = useState<ProjectFormData>({
    name: '',
    description: '',
    color: 'blue',
    tasks: []
  });

  const [expandedTasks, setExpandedTasks] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (project) {
      setFormData({
        name: project.name,
        description: project.description || '',
        color: project.color || 'blue',
        tasks: project.tasks.map(task => ({
          title: task.title,
          description: task.description || '',
          priority: task.priority,
          dueDate: task.dueDate,
          subTasks: task.subTasks.map(subTask => ({
            title: subTask.title
          }))
        }))
      });
    } else {
      setFormData({
        name: '',
        description: '',
        color: 'blue',
        tasks: []
      });
    }
    setExpandedTasks(new Set());
  }, [project, isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) return;

    if (project) {
      // Actualizar proyecto existente
      const updatedProject: Project = {
        ...project,
        name: formData.name,
        description: formData.description,
        color: formData.color,
        tasks: formData.tasks.map((taskData, index) => {
          const existingTask = project.tasks[index];
          return {
            id: existingTask?.id || Date.now().toString() + index,
            title: taskData.title,
            description: taskData.description,
            completed: existingTask?.completed || false,
            priority: taskData.priority,
            dueDate: taskData.dueDate,
            subTasks: taskData.subTasks.map((subTaskData, subIndex) => {
              const existingSubTask = existingTask?.subTasks[subIndex];
              return {
                id: existingSubTask?.id || Date.now().toString() + index + subIndex,
                title: subTaskData.title,
                completed: existingSubTask?.completed || false,
                createdAt: existingSubTask?.createdAt || new Date(),
                updatedAt: new Date()
              };
            }),
            createdAt: existingTask?.createdAt || new Date(),
            updatedAt: new Date()
          };
        }),
        updated_at: new Date().toISOString()
      };
      onSave(updatedProject);
    } else {
      // Crear nuevo proyecto
      onSave(formData);
    }

    onClose();
  };

  const addTask = () => {
    setFormData(prev => ({
      ...prev,
      tasks: [...prev.tasks, {
        title: '',
        description: '',
        priority: 'medium' as TaskPriority,
        dueDate: undefined,
        subTasks: []
      }]
    }));
  };

  const updateTask = (index: number, field: keyof TaskFormData, value: any) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.map((task, i) => 
        i === index ? { ...task, [field]: value } : task
      )
    }));
  };

  const removeTask = (index: number) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.filter((_, i) => i !== index)
    }));
    setExpandedTasks(prev => {
      const newSet = new Set(prev);
      newSet.delete(index);
      return newSet;
    });
  };

  const addSubTask = (taskIndex: number) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.map((task, i) => 
        i === taskIndex ? {
          ...task,
          subTasks: [...task.subTasks, { title: '' }]
        } : task
      )
    }));
  };

  const updateSubTask = (taskIndex: number, subTaskIndex: number, title: string) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.map((task, i) => 
        i === taskIndex ? {
          ...task,
          subTasks: task.subTasks.map((subTask, j) => 
            j === subTaskIndex ? { ...subTask, title } : subTask
          )
        } : task
      )
    }));
  };

  const removeSubTask = (taskIndex: number, subTaskIndex: number) => {
    setFormData(prev => ({
      ...prev,
      tasks: prev.tasks.map((task, i) => 
        i === taskIndex ? {
          ...task,
          subTasks: task.subTasks.filter((_, j) => j !== subTaskIndex)
        } : task
      )
    }));
  };

  const toggleTaskExpansion = (index: number) => {
    setExpandedTasks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(index)) {
        newSet.delete(index);
      } else {
        newSet.add(index);
      }
      return newSet;
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-11/12 max-w-4xl shadow-lg rounded-md bg-white">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-medium text-gray-900">
            {project ? 'Editar Proyecto' : 'Nuevo Proyecto'}
          </h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Información básica del proyecto */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                Nombre del proyecto *
              </label>
              <input
                type="text"
                id="name"
                value={formData.name}
                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label htmlFor="color" className="block text-sm font-medium text-gray-700">
                Color
              </label>
              <select
                id="color"
                value={formData.color}
                onChange={(e) => setFormData(prev => ({ ...prev, color: e.target.value as ProjectColor }))}
                className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
              >
                {colorOptions.map(option => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-gray-700">
              Descripción
            </label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Tareas */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-md font-medium text-gray-900">Tareas</h4>
              <button
                type="button"
                onClick={addTask}
                className="inline-flex items-center px-3 py-2 border border-transparent text-sm leading-4 font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
              >
                <PlusIcon className="h-4 w-4 mr-2" />
                Agregar Tarea
              </button>
            </div>

            <div className="space-y-4 max-h-96 overflow-y-auto">
              {formData.tasks.map((task, taskIndex) => (
                <div key={taskIndex} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <button
                      type="button"
                      onClick={() => toggleTaskExpansion(taskIndex)}
                      className="flex items-center text-sm font-medium text-gray-700 hover:text-gray-900"
                    >
                      {expandedTasks.has(taskIndex) ? (
                        <ChevronDownIcon className="h-4 w-4 mr-1" />
                      ) : (
                        <ChevronRightIcon className="h-4 w-4 mr-1" />
                      )}
                      Tarea {taskIndex + 1}
                    </button>
                    <button
                      type="button"
                      onClick={() => removeTask(taskIndex)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <TrashIcon className="h-4 w-4" />
                    </button>
                  </div>

                  {expandedTasks.has(taskIndex) && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700">
                            Título de la tarea *
                          </label>
                          <input
                            type="text"
                            value={task.title}
                            onChange={(e) => updateTask(taskIndex, 'title', e.target.value)}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            required
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700">
                            Prioridad
                          </label>
                          <select
                            value={task.priority}
                            onChange={(e) => updateTask(taskIndex, 'priority', e.target.value as TaskPriority)}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                          >
                            {priorityOptions.map(option => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700">
                            Descripción
                          </label>
                          <textarea
                            value={task.description}
                            onChange={(e) => updateTask(taskIndex, 'description', e.target.value)}
                            rows={2}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700">
                            Fecha límite
                          </label>
                          <input
                            type="date"
                            value={task.dueDate ? task.dueDate.toISOString().split('T')[0] : ''}
                            onChange={(e) => updateTask(taskIndex, 'dueDate', e.target.value ? new Date(e.target.value) : undefined)}
                            className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                          />
                        </div>
                      </div>

                      {/* SubTareas */}
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <label className="block text-sm font-medium text-gray-700">
                            Sub-tareas
                          </label>
                          <button
                            type="button"
                            onClick={() => addSubTask(taskIndex)}
                            className="inline-flex items-center px-2 py-1 border border-transparent text-xs leading-4 font-medium rounded text-indigo-700 bg-indigo-100 hover:bg-indigo-200"
                          >
                            <PlusIcon className="h-3 w-3 mr-1" />
                            Agregar
                          </button>
                        </div>

                        <div className="space-y-2 max-h-32 overflow-y-auto">
                          {task.subTasks.map((subTask, subTaskIndex) => (
                            <div key={subTaskIndex} className="flex items-center space-x-2">
                              <input
                                type="text"
                                value={subTask.title}
                                onChange={(e) => updateSubTask(taskIndex, subTaskIndex, e.target.value)}
                                placeholder="Título de la sub-tarea"
                                className="flex-1 border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                              />
                              <button
                                type="button"
                                onClick={() => removeSubTask(taskIndex, subTaskIndex)}
                                className="text-red-600 hover:text-red-800"
                              >
                                <TrashIcon className="h-4 w-4" />
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Botones de acción */}
          <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              {project ? 'Actualizar' : 'Crear'} Proyecto
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
