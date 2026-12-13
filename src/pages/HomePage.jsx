import { Link } from 'react-router-dom';

function HomePage() {
  return (
    <section>
      <div className="hero-card">
        <span className="hero-eyebrow">React + React Router + JSONPlaceholder</span>
        <h1 className="hero-title">Gestión de Usuarios y Publicaciones</h1>
        <p className="hero-description">
          Explora los usuarios registrados y administra publicaciones conectadas a la
          API pública de JSONPlaceholder. Consulta perfiles, filtra publicaciones por
          autor y crea, edita o elimina contenido con validación de formularios en
          tiempo real.
        </p>

        <div className="hero-actions">
          <Link to="/usuarios" className="btn btn-primary">
            Ver Usuarios
          </Link>
          <Link to="/publicaciones" className="btn btn-secondary">
            Ir a Publicaciones
          </Link>
        </div>
      </div>

      <div className="grid-home">
        <article className="card">
          <div className="feature-icon" aria-hidden="true">
            👥
          </div>
          <h2 className="post-title">Directorio de Usuarios</h2>
          <p className="post-body">
            Consulta los datos obtenidos desde <code>GET /users</code>: nombre, correo
            electrónico y empresa, con acceso directo a las publicaciones de cada
            usuario.
          </p>
        </article>

        <article className="card">
          <div className="feature-icon" aria-hidden="true">
            📝
          </div>
          <h2 className="post-title">CRUD de Publicaciones</h2>
          <p className="post-body">
            Consume <code>GET /posts</code>, crea nuevas publicaciones, edita las
            existentes y elimínalas mediante formularios validados sin campos vacíos.
          </p>
        </article>

        <article className="card">
          <div className="feature-icon" aria-hidden="true">
            🔎
          </div>
          <h2 className="post-title">Detalle por Usuario</h2>
          <p className="post-body">
            Visualiza publicaciones filtradas por autor y recibe avisos claros cuando se
            crea, edita, elimina o no existen datos disponibles.
          </p>
        </article>
      </div>
    </section>
  );
}

export default HomePage;
