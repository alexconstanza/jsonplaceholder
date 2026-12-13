import { useEffect, useState } from 'react';

function PostForm({
  users = [],
  editingPost = null,
  lockedUserId = null,
  isSubmitting = false,
  onSubmit,
  onCancelEdit,
}) {
  const defaultUserId = lockedUserId
    ? String(lockedUserId)
    : users.length > 0
      ? String(users[0].id)
      : '';

  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [userId, setUserId] = useState(defaultUserId);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingPost) {
      setTitle(editingPost.title || '');
      setBody(editingPost.body || '');
      setUserId(String(editingPost.userId || defaultUserId));
      setErrors({});
    } else {
      setTitle('');
      setBody('');
      setUserId(defaultUserId);
      setErrors({});
    }
  }, [editingPost, defaultUserId]);

  const validate = () => {
    const nextErrors = {};

    if (!title.trim()) {
      nextErrors.title = 'El título es obligatorio y no puede estar vacío.';
    } else if (title.trim().length < 3) {
      nextErrors.title = 'El título debe tener al menos 3 caracteres.';
    }

    if (!body.trim()) {
      nextErrors.body = 'El contenido es obligatorio y no puede estar vacío.';
    } else if (body.trim().length < 5) {
      nextErrors.body = 'El contenido debe tener al menos 5 caracteres.';
    }

    if (!userId) {
      nextErrors.userId = 'Debes seleccionar un usuario autor.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    const success = await onSubmit({
      title: title.trim(),
      body: body.trim(),
      userId: Number(userId),
    });

    if (success && !editingPost) {
      setTitle('');
      setBody('');
      setUserId(defaultUserId);
      setErrors({});
    }
  };

  const handleCancel = () => {
    setTitle('');
    setBody('');
    setUserId(defaultUserId);
    setErrors({});
    if (onCancelEdit) onCancelEdit();
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit} noValidate>
      <h2 className="form-title">
        {editingPost ? `Editar publicación #${editingPost.id}` : 'Nueva publicación'}
      </h2>
      <p className="form-subtitle">
        {editingPost
          ? 'Modifica los campos y guarda los cambios.'
          : 'Completa todos los campos para crear una publicación.'}
      </p>

      {!lockedUserId && (
        <div className="form-group">
          <label htmlFor="post-user" className="form-label">
            Autor
          </label>
          <select
            id="post-user"
            className={`form-control${errors.userId ? ' has-error' : ''}`}
            value={userId}
            onChange={(e) => {
              setUserId(e.target.value);
              if (errors.userId) setErrors((prev) => ({ ...prev, userId: '' }));
            }}
            disabled={isSubmitting || users.length === 0}
          >
            {users.length === 0 ? (
              <option value="">Cargando usuarios...</option>
            ) : (
              users.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.name}
                </option>
              ))
            )}
          </select>
          {errors.userId && <p className="field-error">{errors.userId}</p>}
        </div>
      )}

      <div className="form-group">
        <label htmlFor="post-title" className="form-label">
          Título
        </label>
        <input
          id="post-title"
          type="text"
          className={`form-control${errors.title ? ' has-error' : ''}`}
          placeholder="Ej. Introducción a React Hooks"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors((prev) => ({ ...prev, title: '' }));
          }}
          disabled={isSubmitting}
        />
        {errors.title && <p className="field-error">{errors.title}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="post-body" className="form-label">
          Contenido
        </label>
        <textarea
          id="post-body"
          rows={4}
          className={`form-control${errors.body ? ' has-error' : ''}`}
          placeholder="Escribe el contenido de la publicación..."
          value={body}
          onChange={(e) => {
            setBody(e.target.value);
            if (errors.body) setErrors((prev) => ({ ...prev, body: '' }));
          }}
          disabled={isSubmitting}
        />
        {errors.body && <p className="field-error">{errors.body}</p>}
      </div>

      <div className="btn-group">
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting
            ? editingPost
              ? 'Guardando...'
              : 'Creando...'
            : editingPost
              ? 'Guardar cambios'
              : 'Crear publicación'}
        </button>

        {editingPost && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleCancel}
            disabled={isSubmitting}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}

export default PostForm;
