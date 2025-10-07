# 📚 Gestor de Documentación de APIs

Una aplicación web moderna y completa para crear, organizar y gestionar la documentación de tus APIs de forma interactiva.

## ✨ Características

- 🎯 **Dashboard interactivo** - Visualiza todas tus documentaciones en un solo lugar
- 📝 **Editor completo** - Documenta cada endpoint con todos sus detalles
- 🔧 **Gestión de parámetros** - Define parámetros de query, path y headers
- 🔐 **Autenticación** - Indica qué endpoints requieren autenticación
- 📊 **Esquemas JSON** - Define body y response para cada endpoint
- 🎨 **Interfaz moderna** - Diseño limpio con TailwindCSS
- 💾 **Todo en memoria** - Sin necesidad de backend por ahora

## 🚀 Tecnologías

- **Vue 3** con Composition API
- **Pinia** para gestión de estado
- **Vue Router** para navegación
- **TailwindCSS** para estilos
- **Vite** como bundler

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Compilar para producción
npm run build
```

## 🎯 Estructura del Proyecto

```
src/
├── components/
│   ├── Layout/
│   │   └── MainLayout.vue          # Layout principal con sidebar
│   ├── Endpoints/
│   │   ├── EndpointForm.vue        # Formulario para crear/editar endpoints
│   │   └── EndpointsList.vue       # Lista de endpoints documentados
│   └── Modals/
│       ├── CreateDocumentationModal.vue  # Modal para crear documentación
│       └── EndpointDetailModal.vue       # Modal con detalle completo
├── stores/
│   └── documentationStore.js       # Store de Pinia para gestionar datos
├── views/
│   ├── Dashboard.vue               # Vista principal con lista de docs
│   └── DocumentationEditor.vue     # Editor de documentación
├── router/
│   └── index.js                    # Configuración de rutas
├── App.vue                         # Componente raíz
├── main.js                         # Punto de entrada
└── style.css                       # Estilos globales con Tailwind

```

## 🧩 Funcionalidades Principales

### 1. Dashboard

- Lista todas las documentaciones creadas
- Muestra información resumida (nombre, URL base, cantidad de endpoints)
- Permite crear, abrir y eliminar documentaciones

### 2. Crear Documentación

Al crear una nueva documentación debes proporcionar:
- **Nombre del proyecto**
- **Descripción** (opcional)
- **URL Base / Prefijo** - Se concatena automáticamente con cada endpoint

### 3. Editor de Documentación

Vista dividida en dos paneles:

#### Panel Izquierdo - Formulario
- Nombre del endpoint
- Método HTTP (GET, POST, PUT, PATCH, DELETE)
- URL/Ruta
- Descripción
- Requiere autenticación (checkbox)
- Parámetros (lista editable):
  - Nombre
  - Tipo (query, path, header)
  - Requerido (sí/no)
  - Descripción
- Body (JSON)
- Response (JSON)

#### Panel Derecho - Lista de Endpoints
- Tarjetas visuales con código de colores por método:
  - 🟢 GET - Verde
  - 🔵 POST - Azul
  - 🟠 PUT - Naranja
  - 🟣 PATCH - Púrpura
  - 🔴 DELETE - Rojo
- Indicador de autenticación (🔒)
- Botones para ver detalle, editar y eliminar

### 4. Vista de Detalle

Modal completo que muestra:
- Método y URL completa
- Descripción
- Indicador de autenticación
- Tabla de parámetros
- Esquema del body (JSON prettified)
- Esquema de la response (JSON prettified)
- Fecha de creación

## 🎨 Diseño

La aplicación utiliza un diseño moderno y profesional con:
- Colores neutros y espaciado generoso
- Tarjetas con sombras suaves
- Modales con esquinas redondeadas
- Badges con código de colores para métodos HTTP
- Scrollbar personalizado
- Transiciones suaves

## 🔮 Próximos Pasos

Este proyecto está listo para integrarse con un backend real:
- Laravel
- Supabase
- Firebase
- Cualquier API REST

Solo necesitas conectar el store de Pinia con tu API.

## 📝 Notas

- Todos los datos se manejan en memoria (se pierden al recargar)
- No hay validación de JSON en los campos de body/response
- El prefijo/URL base se muestra pero no se valida

## 👨‍💻 Desarrollo

```bash
# Ejecutar en modo desarrollo
npm run dev

# La aplicación estará disponible en http://localhost:5173
```

## 📄 Licencia

Este proyecto es de uso libre para fines educativos y comerciales.

---

Hecho con ❤️ usando Vue 3 y TailwindCSS

