import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { UsersTable } from './UsersTable';
import { userService } from '../services/userService';
import { useAuth } from '../contexts/AuthContext';
import type { User } from '../types/user';

export const Dashboard = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user, logout } = useAuth();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await userService.getUsers();
        setUsers(response.data);
      } catch (err) {
        setError('Error al cargar los usuarios');
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">
            Dashboard
          </h1>
          <div className="flex items-center space-x-4">
            <Link
              to="/testing"
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition duration-200"
            >
              Testing Route
            </Link>
            <span className="text-gray-600">
              Bienvenido, {user?.first_name} {user?.last_name}
            </span>
            <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition duration-200"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-4">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Lista de Usuarios
        </h2>

        {loading && (
          <div className="flex justify-center items-center py-8">
            <div className="text-lg text-gray-600">Cargando usuarios...</div>
          </div>
        )}

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {!loading && !error && users.length > 0 && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <UsersTable users={users} />
          </div>
        )}

        {!loading && !error && users.length === 0 && (
          <div className="text-center py-8 text-gray-600">
            No se encontraron usuarios
          </div>
        )}
      </main>
    </div>
  );
};
