import React, { useState, useEffect } from 'react';
import { PlusIcon, FolderIcon, ArchiveBoxIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import type { Project, ProjectStatus, ProjectFormData } from '../types';
import { convertApiToProject, convertProjectToApi } from '../types';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';
import { ProjectView } from './ProjectView';
import { Navigation } from './Navigation';
import { useAuth } from '../contexts/AuthContext';
import { listService } from '../services/listService';

export const ProjectsManager: React.FC = () => {
  const { user, logout } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [filter, setFilter] = useState<ProjectStatus>('active');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load projects from API
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await listService.getLists();
        
        if (response.success) {
          const convertedProjects = response.data.map(convertApiToProject);
          setProjects(convertedProjects);
        } else {
          setError('Error al cargar los proyectos');
        }
      } catch (err) {
        console.error('Error fetching projects:', err);
        setError('Error al conectar con el servidor');
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(project => {
    const matchesFilter = filter === 'all' ||
      (filter === 'archived' && project.is_archived) ||
      (filter === 'active' && !project.is_archived);

    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (project.description?.toLowerCase().includes(searchTerm.toLowerCase()) ?? false);

    return matchesFilter && matchesSearch;
  });

  const handleCreateProject = async (projectData: ProjectFormData) => {
    try {
      const response = await listService.createList(convertProjectToApi(projectData));
      
      if (response.success) {
        const newProject = convertApiToProject(response.data);
        setProjects(prev => [...prev, newProject]);
      } else {
        setError('Error al crear el proyecto');
      }
    } catch (err) {
      console.error('Error creating project:', err);
      setError('Error al conectar con el servidor');
    }
  };

  const handleUpdateProject = async (updatedProject: Project) => {
    try {
      const response = await listService.updateList(updatedProject.id, convertProjectToApi(updatedProject));
      
      if (response.success) {
        const updatedProjectFromApi = convertApiToProject(response.data);
        setProjects(prev => prev.map(p => p.id === updatedProjectFromApi.id ? updatedProjectFromApi : p));
        if (selectedProject?.id === updatedProjectFromApi.id) {
          setSelectedProject(updatedProjectFromApi);
        }
      } else {
        setError('Error al actualizar el proyecto');
      }
    } catch (err) {
      console.error('Error updating project:', err);
      setError('Error al conectar con el servidor');
    }
  };

  const handleArchiveProject = async (projectId: string) => {
    try {
      const project = projects.find(p => p.id === projectId);
      if (!project) return;

      const updatedData = {
        name: project.name,
        description: project.description,
        is_archived: !project.is_archived
      };

      const response = await listService.updateList(projectId, updatedData);
      
      if (response.success) {
        const updatedProject = convertApiToProject(response.data);
        setProjects(prev => prev.map(p => p.id === projectId ? updatedProject : p));
      } else {
        setError('Error al archivar el proyecto');
      }
    } catch (err) {
      console.error('Error archiving project:', err);
      setError('Error al conectar con el servidor');
    }
  };

  const handleDeleteProject = async (projectId: string) => {
    try {
      const response = await listService.deleteList(projectId);
      
      if (response.success) {
        setProjects(prev => prev.filter(p => p.id !== projectId));
        if (selectedProject?.id === projectId) {
          setSelectedProject(null);
        }
      } else {
        setError('Error al eliminar el proyecto');
      }
    } catch (err) {
      console.error('Error deleting project:', err);
      setError('Error al conectar con el servidor');
    }
  };

  const openModal = (project?: Project) => {
    setEditingProject(project || null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingProject(null);
  };

  if (selectedProject) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation userInfo={user || undefined} onLogout={logout} />
        <ProjectView
          project={selectedProject}
          onBack={() => setSelectedProject(null)}
          onUpdateProject={handleUpdateProject}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation userInfo={user || undefined} onLogout={logout} />
      
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Proyectos</h1>
              <p className="mt-1 text-sm text-gray-500">
                Gestiona tus proyectos, tareas y subtareas de manera eficiente
              </p>
            </div>
            <button
              onClick={() => openModal()}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <PlusIcon className="h-5 w-5 mr-2" />
              Nuevo Proyecto
            </button>
          </div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder="Buscar proyectos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:placeholder-gray-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>

          {/* Filter tabs */}
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            {[
              { key: 'active', label: 'Activos', icon: FolderIcon },
              { key: 'archived', label: 'Archivados', icon: ArchiveBoxIcon },
              { key: 'all', label: 'Todos', icon: null }
            ].map(({ key, label, icon: Icon }) => (
              <button
                key={key}
                onClick={() => setFilter(key as ProjectStatus)}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  filter === key
                    ? 'bg-white text-indigo-700 shadow-sm'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {Icon && <Icon className="h-4 w-4 mr-2" />}
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
            <p className="mt-2 text-sm text-gray-500">Cargando proyectos...</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="text-center py-12">
            <div className="text-red-600 mb-2">⚠️</div>
            <h3 className="text-sm font-medium text-red-900">{error}</h3>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 text-sm text-red-600 hover:text-red-500"
            >
              Intentar de nuevo
            </button>
          </div>
        )}

        {/* Projects Grid */}
        {!loading && !error && (
          <>
            {filteredProjects.length === 0 ? (
              <div className="text-center py-12">
                <FolderIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No hay proyectos</h3>
                <p className="mt-1 text-sm text-gray-500">
                  {searchTerm ? 'No se encontraron proyectos que coincidan con tu búsqueda.' : 'Comienza creando un nuevo proyecto.'}
                </p>
                {!searchTerm && (
                  <div className="mt-6">
                    <button
                      onClick={() => openModal()}
                      className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                      <PlusIcon className="h-5 w-5 mr-2" />
                      Nuevo Proyecto
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map(project => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onClick={() => setSelectedProject(project)}
                    onEdit={() => openModal(project)}
                    onArchive={() => handleArchiveProject(project.id)}
                    onDelete={() => handleDeleteProject(project.id)}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Modal */}
      <ProjectModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSave={(project: Project | ProjectFormData) => {
          if (editingProject) {
            handleUpdateProject(project as Project);
          } else {
            handleCreateProject(project as ProjectFormData);
          }
        }}
        project={editingProject}
      />
    </div>
  );
};
