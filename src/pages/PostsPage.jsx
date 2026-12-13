import { useEffect, useMemo, useState } from 'react';
import AlertMessage from '../components/AlertMessage';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import PostCard from '../components/PostCard';
import PostForm from '../components/PostForm';
import {
  createPost,
  deletePost,
  getPosts,
  getUsers,
  updatePost,
} from '../services/api';

function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingPost, setEditingPost] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUserFilter, setSelectedUserFilter] = useState('all');

  useEffect(() => {
    let isMounted = true;

    async function loadData() {
      try {
        setLoading(true);
        const [postsData, usersData] = await Promise.all([getPosts(), getUsers()]);
        if (isMounted) {
          setPosts(Array.isArray(postsData) ? postsData : []);
          setUsers(Array.isArray(usersData) ? usersData : []);
        }
      } catch {
        if (isMounted) {
          setFeedback({
            type: 'error',
            message: 'Ocurrió un error al cargar las publicaciones desde la API.',
          });
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  const userNameById = useMemo(() => {
    const map = {};
    users.forEach((user) => {
      map[user.id] = user.name;
    });
    return map;
  }, [users]);

  const filteredPosts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesUser =
        selectedUserFilter === 'all' || String(post.userId) === selectedUserFilter;
      const matchesQuery =
        !query ||
        post.title?.toLowerCase().includes(query) ||
        post.body?.toLowerCase().includes(query);
      return matchesUser && matchesQuery;
    });
  }, [posts, searchTerm, selectedUserFilter]);

  const handleCreateOrUpdate = async (formData) => {
    try {
      setIsSubmitting(true);

      if (editingPost) {
        const updated = await updatePost(editingPost.id, formData);
        setPosts((prev) =>
          prev.map((item) =>
            item.id === editingPost.id ? { ...item, ...updated, id: editingPost.id } : item
          )
        );
        setEditingPost(null);
        setFeedback({
          type: 'success',
          message: `Publicación #${editingPost.id} editada correctamente.`,
        });
        return true;
      }

      const created = await createPost(formData);
      setPosts((prev) => {
        const maxExistingId = prev.reduce((max, item) => Math.max(max, item.id), 100);
        const uniqueId = created?.id && !prev.some((p) => p.id === created.id)
          ? created.id
          : maxExistingId + 1;

        return [
          {
            ...created,
            ...formData,
            id: uniqueId,
          },
          ...prev,
        ];
      });
      setFeedback({
        type: 'success',
        message: 'Publicación creada correctamente.',
      });
      return true;
    } catch {
      setFeedback({
        type: 'error',
        message: editingPost
          ? 'No se pudo editar la publicación. Intenta nuevamente.'
          : 'No se pudo crear la publicación. Intenta nuevamente.',
      });
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (postId) => {
    try {
      setDeletingId(postId);
      await deletePost(postId);
      setPosts((prev) => prev.filter((item) => item.id !== postId));
      if (editingPost?.id === postId) {
        setEditingPost(null);
      }
      setFeedback({
        type: 'success',
        message: `Publicación #${postId} eliminada correctamente.`,
      });
    } catch {
      setFeedback({
        type: 'error',
        message: 'No se pudo eliminar la publicación. Intenta nuevamente.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleStartEdit = (post) => {
    setEditingPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedUserFilter('all');
  };

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Publicaciones</h1>
          <p className="page-subtitle">
            Crea, edita y elimina publicaciones conectadas a <code>GET /posts</code>.
          </p>
        </div>
        <span className="badge badge-primary">
          {filteredPosts.length}{' '}
          {filteredPosts.length === 1 ? 'publicación' : 'publicaciones'}
        </span>
      </div>

      <AlertMessage
        type={feedback?.type}
        message={feedback?.message}
        onClose={() => setFeedback(null)}
      />

      <div className="posts-layout">
        <PostForm
          users={users}
          editingPost={editingPost}
          isSubmitting={isSubmitting}
          onSubmit={handleCreateOrUpdate}
          onCancelEdit={() => setEditingPost(null)}
        />

        <div>
          <div className="toolbar">
            <input
              type="search"
              className="form-control toolbar-search"
              placeholder="Buscar por título o contenido..."
              aria-label="Buscar publicaciones"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <select
              className="form-control toolbar-select"
              aria-label="Filtrar por usuario"
              value={selectedUserFilter}
              onChange={(e) => setSelectedUserFilter(e.target.value)}
            >
              <option value="all">Todos los usuarios</option>
              {users.map((user) => (
                <option key={user.id} value={String(user.id)}>
                  {user.name}
                </option>
              ))}
            </select>
          </div>

          {loading ? (
            <LoadingSpinner text="Cargando publicaciones..." />
          ) : filteredPosts.length === 0 ? (
            <EmptyState
              title="No hay datos disponibles"
              description={
                searchTerm.trim() || selectedUserFilter !== 'all'
                  ? 'No hay publicaciones que coincidan con los filtros aplicados.'
                  : 'Actualmente no existen publicaciones para mostrar.'
              }
              action={
                searchTerm.trim() || selectedUserFilter !== 'all' ? (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={clearFilters}
                  >
                    Restablecer filtros
                  </button>
                ) : null
              }
            />
          ) : (
            <div className="grid-posts">
              {filteredPosts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  authorName={userNameById[post.userId]}
                  isEditing={editingPost?.id === post.id}
                  isDeleting={deletingId === post.id}
                  onEdit={handleStartEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export default PostsPage;
