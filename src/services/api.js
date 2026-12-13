import axios from 'axios';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json; charset=UTF-8',
  },
  timeout: 10000,
});

/**
 * Obtiene la lista completa de usuarios desde GET /users.
 */
export async function getUsers() {
  const response = await apiClient.get('/users');
  return response.data;
}

/**
 * Obtiene la información de un usuario específico desde GET /users/:id.
 */
export async function getUserById(userId) {
  const response = await apiClient.get(`/users/${userId}`);
  return response.data;
}

/**
 * Obtiene todas las publicaciones desde GET /posts.
 */
export async function getPosts() {
  const response = await apiClient.get('/posts');
  return response.data;
}

/**
 * Obtiene las publicaciones filtradas por usuario desde GET /posts?userId=:id.
 */
export async function getPostsByUser(userId) {
  const response = await apiClient.get('/posts', {
    params: { userId },
  });
  return response.data;
}

/**
 * Crea una nueva publicación mediante POST /posts.
 */
export async function createPost(postData) {
  const response = await apiClient.post('/posts', {
    title: postData.title.trim(),
    body: postData.body.trim(),
    userId: Number(postData.userId),
  });
  return response.data;
}

/**
 * Actualiza una publicación existente mediante PUT /posts/:id.
 * Nota: JSONPlaceholder solo almacena los IDs 1..100 en su servidor simulado;
 * para publicaciones recién creadas en sesión (id > 100) devolvemos el objeto actualizado
 * para evitar errores 500 de la API simulada.
 */
export async function updatePost(id, postData) {
  const numericId = Number(id);
  const payload = {
    id: numericId,
    title: postData.title.trim(),
    body: postData.body.trim(),
    userId: Number(postData.userId),
  };

  if (numericId > 100) {
    return payload;
  }

  const response = await apiClient.put(`/posts/${numericId}`, payload);
  return response.data;
}

/**
 * Elimina una publicación mediante DELETE /posts/:id.
 */
export async function deletePost(id) {
  const numericId = Number(id);
  if (numericId > 100) {
    return { deleted: true, id: numericId };
  }

  await apiClient.delete(`/posts/${numericId}`);
  return { deleted: true, id: numericId };
}
