import { useEffect, useState } from 'react';
import AlertMessage from '../components/AlertMessage';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';
import UserCard from '../components/UserCard';
import { getUsers } from '../services/api';

function UsersPage() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function fetchUsers() {
      try {
        setLoading(true);
        setError('');
        const data = await getUsers();
        if (isMounted) {
          setUsers(Array.isArray(data) ? data : []);
        }
      } catch {
        if (isMounted) {
          setError('No se pudieron cargar los usuarios. Intenta nuevamente.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    fetchUsers();

    return () => {
      isMounted = false;
    };
  }, []);

  const filteredUsers = users.filter((user) => {
    const query = search.trim().toLowerCase();
    if (!query) return true;
    return (
      user.name?.toLowerCase().includes(query) ||
      user.email?.toLowerCase().includes(query) ||
      user.company?.name?.toLowerCase().includes(query)
    );
  });

  return (
    <section>
      <div className="page-header">
        <div>
          <h1 className="page-title">Usuarios</h1>
          <p className="page-subtitle">
            Listado de usuarios obtenidos desde <code>GET /users</code>.
          </p>
        </div>

        <div className="toolbar-search" style={{ maxWidth: 320 }}>
          <label htmlFor="user-search" className="form-label">
            Buscar usuario
          </label>
          <input
            id="user-search"
            type="search"
            className="form-control"
            placeholder="Nombre, correo o empresa..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <AlertMessage type="error" message={error} onClose={() => setError('')} />

      {loading ? (
        <LoadingSpinner text="Cargando usuarios..." />
      ) : filteredUsers.length === 0 ? (
        <EmptyState
          title="No hay datos disponibles"
          description={
            search.trim()
              ? 'No se encontraron usuarios que coincidan con tu búsqueda.'
              : 'La lista de usuarios está vacía en este momento.'
          }
          action={
            search.trim() ? (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setSearch('')}
              >
                Limpiar búsqueda
              </button>
            ) : null
          }
        />
      ) : (
        <div className="grid-users">
          {filteredUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
        </div>
      )}
    </section>
  );
}

export default UsersPage;
