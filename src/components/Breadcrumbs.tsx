import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronRightIcon, HomeIcon } from '@heroicons/react/24/outline';

interface BreadcrumbItem {
  name: string;
  href?: string;
  current?: boolean;
}

export const Breadcrumbs: React.FC = () => {
  const location = useLocation();

  const getBreadcrumbs = (): BreadcrumbItem[] => {
    const path = location.pathname;

    const routes: Record<string, BreadcrumbItem[]> = {
      '/dashboard': [
        { name: 'Dashboard', current: true }
      ],
      '/projects': [
        { name: 'Dashboard', href: '/dashboard' },
        { name: 'Proyectos', current: true }
      ],
      '/testing': [
        { name: 'Dashboard', href: '/dashboard' },
        { name: 'Testing', current: true }
      ]
    };

    return routes[path] || [{ name: 'Dashboard', href: '/dashboard' }];
  };

  const breadcrumbs = getBreadcrumbs();

  return (
    <nav className="flex" aria-label="Breadcrumb">
      <ol className="inline-flex items-center space-x-1 md:space-x-3">
        <li className="inline-flex items-center">
          <Link
            to="/dashboard"
            className="inline-flex items-center text-sm font-medium text-gray-700 hover:text-indigo-600"
          >
            <HomeIcon className="w-4 h-4 mr-2" />
            Inicio
          </Link>
        </li>

        {breadcrumbs.length > 1 && breadcrumbs.slice(1).map((item, index) => (
          <li key={index}>
            <div className="flex items-center">
              <ChevronRightIcon className="w-6 h-6 text-gray-400" />
              {item.current ? (
                <span className="ml-1 text-sm font-medium text-gray-500 md:ml-2">
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.href!}
                  className="ml-1 text-sm font-medium text-gray-700 hover:text-indigo-600 md:ml-2"
                >
                  {item.name}
                </Link>
              )}
            </div>
          </li>
        ))}
      </ol>
    </nav>
  );
};
