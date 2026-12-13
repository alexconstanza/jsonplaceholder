function LoadingSpinner({ text = 'Cargando datos...' }) {
  return (
    <div className="loading-box" role="status" aria-live="polite">
      <div className="spinner" />
      <span>{text}</span>
    </div>
  );
}

export default LoadingSpinner;
