// src/components/Loader.jsx
import "../CSS/Loader.css";

export default function Loader() {
  return (
    <div className="loader-container">
      <div className="spinner"></div>
      <p>Cargando personajes...</p>
    </div>
  );
}
