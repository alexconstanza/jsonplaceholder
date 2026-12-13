import { Link } from 'react-router-dom';
import EmptyState from '../components/EmptyState';

function NotFoundPage() {
  return (
    <EmptyState
      title="Página no encontrada"
      description="La ruta que intentas visitar no existe en esta aplicación."
      action={
        <Link to="/" className="btn btn-primary">
          Volver al Inicio
        </Link>
      }
    />
  );
}

export default NotFoundPage;
