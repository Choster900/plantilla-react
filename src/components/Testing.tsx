import { Link } from 'react-router-dom';

export const Testing = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg max-w-md w-full mx-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-4 text-center">
          Testing Route
        </h1>
        <p className="text-gray-600 text-center text-xl mb-6">
          ¡Hola mundo!
        </p>
        <div className="text-center">
          <Link
            to="/dashboard"
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded transition duration-200"
          >
            Volver al Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};
