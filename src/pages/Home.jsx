// src/pages/Home.jsx
import { Link } from "react-router-dom";
import "../CSS/Home.css";

export default function Home() {
  return (
    <div className="home-container">
      <div className="home-content">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/9/98/The_Simpsons_yellow_logo.svg/1200px-The_Simpsons_yellow_logo.svg.png"
          alt="The Simpsons Logo"
          className="home-logo"
        />

        <h2>Welcome to The Simpsons App!</h2>
        <p>
          Explora el mundo de Springfield: conoce a sus personajes,
          visita los lugares más icónicos y revive los episodios más memorables
          de la familia más divertida de la televisión.
        </p>

        <div className="home-buttons">
          <Link to="/personajes" className="btn">👨‍👩‍👧‍👦 Personajes</Link>
          <Link to="/lugares" className="btn">🏠 Lugares</Link>
          <Link to="/episodios" className="btn">📺 Episodios</Link>
        </div>
      </div>
    </div>
  );
}
