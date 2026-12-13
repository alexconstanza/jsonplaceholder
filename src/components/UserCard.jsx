import { Link } from 'react-router-dom';

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('');
}

function UserCard({ user }) {
  return (
    <article className="card user-card">
      <div>
        <div className="user-header">
          <div className="user-avatar" aria-hidden="true">
            {getInitials(user.name)}
          </div>
          <div>
            <h2 className="user-name">{user.name}</h2>
            <span className="user-username">@{user.username}</span>
          </div>
        </div>

        <div className="user-meta">
          <div className="user-meta-item">
            <strong>Correo:</strong> {user.email}
          </div>
          <div className="user-meta-item">
            <strong>Empresa:</strong> {user.company?.name || 'Sin empresa registrada'}
          </div>
        </div>
      </div>

      <Link to={`/usuarios/${user.id}`} className="btn btn-primary">
        Ver publicaciones
      </Link>
    </article>
  );
}

export default UserCard;
