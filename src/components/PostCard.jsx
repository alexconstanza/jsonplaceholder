import { useState } from 'react';
import { Link } from 'react-router-dom';

function PostCard({
  post,
  authorName,
  isEditing = false,
  isDeleting = false,
  onEdit,
  onDelete,
  showAuthorLink = true,
}) {
  const [confirmingDelete, setConfirmingDelete] = useState(false);

  const handleConfirmDelete = async () => {
    await onDelete(post.id);
    setConfirmingDelete(false);
  };

  return (
    <article className={`card post-card${isEditing ? ' is-editing' : ''}`}>
      <div>
        <div className="post-meta-row">
          <span className="badge badge-primary">Publicación #{post.id}</span>
          {authorName && showAuthorLink ? (
            <Link to={`/usuarios/${post.userId}`} className="badge">
              Autor: {authorName}
            </Link>
          ) : authorName ? (
            <span className="badge">Autor: {authorName}</span>
          ) : (
            <span className="badge">Usuario #{post.userId}</span>
          )}
        </div>

        <h3 className="post-title">{post.title}</h3>
        <p className="post-body">{post.body}</p>
      </div>

      <div className="post-actions">
        {!confirmingDelete ? (
          <div className="btn-group">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onEdit(post)}
              disabled={isDeleting}
            >
              Editar
            </button>
            <button
              type="button"
              className="btn btn-ghost-danger btn-sm"
              onClick={() => setConfirmingDelete(true)}
              disabled={isDeleting}
            >
              Eliminar
            </button>
          </div>
        ) : (
          <div className="confirm-inline">
            <span>¿Confirmar eliminación?</span>
            <button
              type="button"
              className="btn btn-danger btn-sm"
              onClick={handleConfirmDelete}
              disabled={isDeleting}
            >
              {isDeleting ? 'Eliminando...' : 'Sí, eliminar'}
            </button>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setConfirmingDelete(false)}
              disabled={isDeleting}
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

export default PostCard;
