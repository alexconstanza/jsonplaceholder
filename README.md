# JSONPlaceholder Explorer — React

**Nombre de la aplicación:** JSONPlaceholder Explorer — React  
**Creador:** Edgar Constanza  
**Grupo:** WDFRT2  

Aplicación web desarrollada con **React**, **Vite**, **React Router** y **Axios** que consume la API pública [JSONPlaceholder](https://jsonplaceholder.typicode.com) para consultar usuarios y administrar publicaciones mediante rutas, formularios validados y manejo de estado con React Hooks.

---

## Información del proyecto

- **Tecnologías:** React 18, Vite 6, React Router DOM 6, Axios.
- **Consumo de API:** Cliente centralizado en `src/services/api.js` conectado a `https://jsonplaceholder.typicode.com`.
- **Hooks utilizados:** `useState`, `useEffect` y `useMemo` para la carga asíncrona de datos, filtrado y control de formularios.

---

## Cómo funciona la aplicación

### 1. Navegación y vistas (`React Router`)
La aplicación utiliza `BrowserRouter` en `src/App.jsx` con una barra de navegación persistente (`Navbar.jsx`) y un pie de página (`Footer.jsx`):

- **Inicio (`/` — `HomePage.jsx`):** Presenta un resumen general del proyecto y accesos directos hacia **Usuarios** y **Publicaciones**.
- **Usuarios (`'/usuarios'` — `UsersPage.jsx`):**
  - Consulta `GET /users` al cargar la vista.
  - Muestra cada usuario en una tarjeta (`UserCard.jsx`) con su **nombre**, **nombre de usuario**, **correo electrónico** y **empresa**.
  - Incluye un buscador en tiempo real por nombre, correo o empresa.
  - Cada tarjeta incluye el botón **Ver publicaciones**, que redirige a `/usuarios/:id`.
- **Detalle por Usuario (`'/usuarios/:id'` — `UserDetailPage.jsx`):**
  - Obtiene el usuario correspondiente y sus publicaciones filtradas mediante `GET /posts?userId=:id`.
  - Permite crear, editar y eliminar publicaciones asociadas a ese usuario.
  - Muestra un mensaje amigable (`EmptyState.jsx`) si el usuario no existe o si no tiene publicaciones disponibles.
- **Publicaciones (`'/publicaciones'` — `PostsPage.jsx`):**
  - Carga simultáneamente `GET /posts` y `GET /users` para mostrar cada publicación junto con el nombre de su autor.
  - Permite filtrar publicaciones por texto (título o contenido) y por usuario autor.
  - Integra el formulario lateral (`PostForm.jsx`) para crear y editar publicaciones, además de eliminación con confirmación inline en cada tarjeta (`PostCard.jsx`).
- **Ruta no encontrada (`*` — `NotFoundPage.jsx`):** Muestra un aviso amigable y un enlace para volver al Inicio.

### 2. Formularios, validaciones y notificaciones
- **Validación estricta (`PostForm.jsx`):** No permite enviar campos vacíos ni cadenas con solo espacios en blanco. Exige un autor seleccionado, un título de al menos 3 caracteres y un contenido de al menos 5 caracteres, mostrando mensajes de error específicos debajo de cada campo.
- **Mensajes claros (`AlertMessage.jsx` y `EmptyState.jsx`):**
  - Confirmación al **crear** una publicación.
  - Confirmación al **editar** una publicación.
  - Confirmación al **eliminar** una publicación (con paso previo de confirmación inline para evitar borrados accidentales).
  - Estado vacío claro cuando **no hay datos disponibles** o cuando un filtro no arroja resultados.

### 3. Comportamiento con la API simulada JSONPlaceholder
JSONPlaceholder es una API REST de pruebas que responde con códigos reales (`200`, `201`), pero no persiste cambios en su base de datos y solo almacena registros de publicaciones con IDs del `1` al `100`:
- Al crear una publicación (`POST /posts`), la aplicación actualiza el estado local asignando un identificador único en sesión para evitar claves duplicadas en React.
- Al editar (`PUT /posts/:id`) o eliminar (`DELETE /posts/:id`) publicaciones creadas en sesión (`id > 100`), la capa de servicio en `src/services/api.js` resuelve la operación localmente para evitar errores `500` del servidor simulado y mantener la consola del navegador limpia.

---

## Estructura de carpetas

```text
├── public/
│   └── _redirects          # Regla SPA para recargar rutas en Netlify
├── src/
│   ├── components/
│   │   ├── AlertMessage.jsx
│   │   ├── EmptyState.jsx
│   │   ├── Footer.jsx
│   │   ├── LoadingSpinner.jsx
│   │   ├── Navbar.jsx
│   │   ├── PostCard.jsx
│   │   ├── PostForm.jsx
│   │   └── UserCard.jsx
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── PostsPage.jsx
│   │   ├── UserDetailPage.jsx
│   │   └── UsersPage.jsx
│   ├── services/
│   │   └── api.js          # Peticiones HTTP con Axios
│   ├── App.jsx             # Definición de rutas
│   ├── index.css           # Estilos globales
│   └── main.jsx            # Punto de entrada de React
├── index.html
├── netlify.toml            # Configuración de build y redirecciones en Netlify
├── package.json
└── vite.config.js
```

---

## Ejecución en local

1. Instala las dependencias:
   ```bash
   npm install
   ```
   *(En Windows PowerShell con ejecución de scripts restringida, usa `npm.cmd install`).*

2. Inicia el servidor de desarrollo:
   ```bash
   npm run dev
   ```
   *(O `npm.cmd run dev` en PowerShell).*

3. Abre en tu navegador la URL que muestra Vite (por defecto `http://localhost:5173/`).

---

## Compilación y despliegue en Netlify

Para generar la carpeta de producción (`dist/`):

```bash
npm run build
```

El proyecto incluye `netlify.toml` y `public/_redirects` (`/* /index.html 200`) para que las rutas de React Router funcionen correctamente al recargar la página en Netlify. Puedes subir directamente la carpeta `dist/` en **Netlify Drop** o conectar el repositorio de GitHub para despliegue automático.
