# Sistema de Gestión de Proyectos y Tareas

## Descripción del Proyecto

Este es un sistema completo de gestión de proyectos y tareas desarrollado con React, TypeScript y Tailwind CSS. Permite a los usuarios crear, gestionar y hacer seguimiento de proyectos con sus respectivas tareas y subtareas.

## Características Principales

### 🎯 Gestión de Proyectos
- **Crear proyectos** con título, descripción y color personalizable
- **Visualización de proyectos** en tarjetas con información detallada
- **Filtros y búsqueda** para encontrar proyectos rápidamente
- **Archivar/desarchivar** proyectos
- **Progreso visual** de cada proyecto

### ✅ Gestión de Tareas
- **Crear tareas** dentro de proyectos
- **Prioridades** (Alta, Media, Baja) con indicadores visuales
- **Fechas de vencimiento** con alertas de tareas vencidas
- **Estados de completado** con checkboxes interactivos
- **Descripciones detalladas** para cada tarea

### 📋 Gestión de Subtareas
- **Crear subtareas** dentro de cada tarea
- **Progreso granular** con barras de progreso
- **Completado independiente** de subtareas
- **Gestión dinámica** de subtareas

### 🎨 Interfaz de Usuario
- **Diseño responsive** para móviles y desktop
- **Navegación intuitiva** con breadcrumbs
- **Colores personalizables** para proyectos
- **Modales modernas** para creación y edición
- **Indicadores visuales** de estado y progreso

## Estructura de Componentes

### Componentes Principales

1. **Dashboard**: Pantalla principal con resumen y acciones rápidas
2. **ProjectsManager**: Gestión completa de proyectos
3. **ProjectView**: Vista detallada de un proyecto específico
4. **ProjectModal**: Modal para crear/editar proyectos con tareas
5. **TaskModal**: Modal especializado para gestión de tareas
6. **ProjectCard**: Tarjeta de proyecto con información resumida
7. **Navigation**: Barra de navegación consistente
8. **Breadcrumbs**: Navegación contextual

### Tipos de Datos

```typescript
// Tipos principales
export interface Project {
  id: string;
  title: string;
  description?: string;
  color: ProjectColor;
  archived: boolean;
  tasks: Task[];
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

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}
```

## Rutas de Navegación

- `/dashboard` - Pantalla principal
- `/projects` - Gestión de proyectos y tareas
- `/testing` - Página de pruebas
- `/login` - Autenticación

## Funcionalidades Implementadas

### En el Dashboard
- ✅ Resumen estadístico de proyectos y tareas
- ✅ Acciones rápidas para navegación
- ✅ Información del usuario
- ✅ Navegación hacia proyectos

### En la Gestión de Proyectos
- ✅ Crear proyectos con tareas y subtareas desde un modal
- ✅ Editar proyectos existentes
- ✅ Vista de tarjetas con información resumida
- ✅ Filtros (Activos, Archivados, Todos)
- ✅ Búsqueda por título y descripción
- ✅ Indicadores de progreso
- ✅ Contadores de tareas completadas/pendientes/vencidas

### En la Vista de Proyecto
- ✅ Lista detallada de tareas
- ✅ Gestión completa de tareas y subtareas
- ✅ Filtros por estado de tarea
- ✅ Indicadores de prioridad y fechas vencidas
- ✅ Progreso visual del proyecto
- ✅ Edición inline de tareas

### En los Modales
- ✅ **ProjectModal**: Crear/editar proyectos con tareas anidadas
- ✅ **TaskModal**: Gestión detallada de tareas individuales
- ✅ Validación de formularios
- ✅ Gestión dinámica de subtareas
- ✅ Interfaz expandible/colapsable

## Características Visuales

### Colores de Proyecto
- 🔵 Azul, 🟢 Verde, 🟡 Amarillo, 🔴 Rojo
- 🟣 Morado, 🩷 Rosa, 🟦 Índigo, ⚫ Gris

### Prioridades de Tarea
- 🔴 **Alta**: Fondo rojo claro
- 🟡 **Media**: Fondo amarillo claro
- 🟢 **Baja**: Fondo verde claro

### Estados Visuales
- ✅ Tareas completadas con checkmark
- ⏰ Tareas vencidas en rojo
- 📊 Barras de progreso animadas
- 🏷️ Badges de estado y prioridad

## Tecnologías Utilizadas

- **React 19** - Framework principal
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos y diseño
- **React Router** - Navegación
- **Heroicons** - Iconografía
- **Vite** - Herramienta de desarrollo

## Próximas Mejoras

### Funcionalidades Planificadas
- [ ] Drag & drop para reordenar tareas
- [ ] Calendario de tareas
- [ ] Notificaciones de vencimiento
- [ ] Colaboración entre usuarios
- [ ] Exportación de proyectos
- [ ] Templates de proyecto
- [ ] Dashboard con gráficos
- [ ] Integración con APIs externas

### Mejoras Técnicas
- [ ] Tests unitarios
- [ ] State management con Context API avanzado
- [ ] Optimización de rendimiento
- [ ] Progressive Web App (PWA)
- [ ] Tema oscuro/claro
- [ ] Internacionalización

## Instalación y Uso

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build
```

## Estructura de Archivos

```
src/
├── components/
│   ├── Dashboard.tsx
│   ├── ProjectsManager.tsx
│   ├── ProjectView.tsx
│   ├── ProjectModal.tsx
│   ├── TaskModal.tsx
│   ├── ProjectCard.tsx
│   ├── Navigation.tsx
│   └── Breadcrumbs.tsx
├── types/
│   └── index.ts
├── contexts/
│   └── AuthContext.tsx
└── services/
    └── [servicios existentes]
```

Este sistema proporciona una base sólida para la gestión de proyectos y tareas, con una interfaz moderna y funcionalidades completas para equipos de trabajo.
