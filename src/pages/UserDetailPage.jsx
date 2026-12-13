import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import AlertMessage from '../components/AlertMessage';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import PostCard from '../components/PostCard';
import PostForm from '../components/PostForm';
import {
  createPost,
  deletePost,
  getPostsByUser,
  getUsers,
  updatePost,
} from '../services/api';

function UserDetailPage() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [editingPost, setEditingPost] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadUserAndPosts() {
      try {
        setLoading(true);
        setFeedback(null);
        setEditingPost(null);

        const [usersData, userPosts] = await Promise.all([
          getUsers(),
          getPostsByUser(id),
        ]);

        if (!isMounted) return;

        const foundUser = Array.isArray(usersData)
          ? usersData.find((item) => String(item.id) === String(id)) || null
          : null;

        setUser(foundUser);
        setPosts(foundUser && Array.isArray(userPosts) ? userPosts : []);
      } catch {
        if (isMounted) {
          setFeedback({
            type: 'error',
            message: 'No se pudo cargar la información del usuario.',
          });
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadUserAndPosts();

    return () => {
      isMounted = false;
    };
  }, [id]);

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
        message: 'Publicación creada correctamente para este usuario.',
      });
      return true;
    } catch {
      setFeedback({
        type: 'error',
        message: editingPost
          ? 'No se pudo editar la publicación.'
          : 'No se pudo crear la publicación.',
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
        message: 'No se pudo eliminar la publicación.',
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleStartEdit = (post) => {
    setEditingPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (loading) {
    return <LoadingSpinner text="Cargando detalle del usuario..." />;
  }

  if (!user) {
    return (
      <section>
        <Link to="/usuarios" className="breadcrumb-back">
          ← Volver a Usuarios
        </Link>
        <AlertMessage
          type={feedback?.type}
          message={feedback?.message}
          onClose={() => setFeedback(null)}
        />
        <EmptyState
          title="No hay datos disponibles"
          description="No se encontró el usuario solicitado o no tiene información disponible."
          action={
            <Link to="/usuarios" className="btn btn-primary">
              Ver todos los usuarios
            </Link>
          }
        />
      </section>
    );
  }

  return (
    <section>
      <Link to="/usuarios" className="breadcrumb-back">
        ← Volver a Usuarios
      </Link>

      <div className="card user-detail-banner">
        <div>
          <h1 className="page-title">{user.name}</h1>
          <p className="page-subtitle">
            <strong>Correo:</strong> {user.email} · <strong>Empresa:</strong>{' '}
            {user.company?.name || 'No especificada'}
          </p>
        </div>
        <span className="badge badge-primary">
          {posts.length} {posts.length === 1 ? 'publicación' : 'publicaciones'}
        </span>
      </div>

      <AlertMessage
        type={feedback?.type}
        message={feedback?.message}
        onClose={() => setFeedback(null)}
      />

      <div className="posts-layout">
        <PostForm
          users={[user]}
          lockedUserId={user.id}
          editingPost={editingPost}
          isSubmitting={isSubmitting}
          onSubmit={handleCreateOrUpdate}
          onCancelEdit={() => setEditingPost(null)}
        />

        <div>
          {posts.length === 0 ? (
            <EmptyState
              title="No hay publicaciones disponibles"
              description={`El usuario ${user.name} no tiene publicaciones registradas en este momento. Puedes crear una nueva desde el formulario.`}
            />
          ) : (
            <div className="grid-posts">
              {posts.map((post) => (
                <PostCard
                  key={post.id}
                  post={post}
                  authorName={user.name}
                  showAuthorLink={false}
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

export default UserDetailPage;
