import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import "../CSS/CharacterDetail.css";

export default function CharacterDetail() {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCharacter = async () => {
      try {
        const res = await fetch(`https://thesimpsonsapi.com/api/characters/${id}`);
        const data = await res.json();
        setCharacter(data);
      } catch (error) {
        console.error("Error al obtener el personaje:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCharacter();
  }, [id]);

  if (loading) return <p className="loading">Cargando...</p>;
  if (!character) return <p className="error">No se encontró el personaje</p>;

  // Imagen desde CDN
  const imageUrl = `https://cdn.thesimpsonsapi.com/1280${character.portrait_path}`;

  // Traducciones
  const translateStatus = (status) => {
    const s = (status || "").toLowerCase();
    if (s === "alive") return "Vivo";
    if (s === "dead") return "Muerto";
    if (s === "deceased") return "Fallecido";
    return "Desconocido";
  };

  const translateGender = (gender) => {
    if (!gender) return "Desconocido";
    return gender.toLowerCase() === "male" ? "Masculino" :
           gender.toLowerCase() === "female" ? "Femenino" : "Desconocido";
  };

  const translateOccupation = (occupation) => {
    const o = (occupation || "").toLowerCase();
    const dic = {
      "safety inspector": "Inspector de seguridad",
      unemployed: "Desempleado(a)",
      student: "Estudiante",
      teacher: "Profesor(a)",
      bartender: "Cantinero",
      doctor: "Doctor(a)",
      mayor: "Alcalde",
      unknown: "Desconocido",
    };
    return dic[o] || occupation || "Desconocido";
  };

  const status = translateStatus(character.status);
  const gender = translateGender(character.gender);
  const occupation = translateOccupation(character.occupation);

  return (
    <div className="detail-bg">
      <div className="detail-container">
        <img src={imageUrl} alt={character.name} className="detail-image" />

        <h2>{character.name}</h2>
        <p className="occupation">{occupation}</p>

        <div className="info-grid">
          <p><strong>Edad:</strong> {character.age || "Desconocida"}</p>
          <p><strong>Género:</strong> {gender}</p>
          <p><strong>Estado:</strong> <span className={status === "Vivo" ? "alive" : "dead"}>{status}</span></p>
          <p><strong>Fecha de nacimiento:</strong> {character.birthdate || "Desconocida"}</p>
        </div>

        {/* 🔹 Descripción */}
        {character.description && (
          <div className="description">
            <h3>Descripción</h3>
            <p>{character.description}</p>
          </div>
        )}

        {/* 🔹 Frases */}
        {character.phrases && character.phrases.length > 0 && (
          <div className="phrases">
            <h3>Frases icónicas</h3>
            <ul>
              {character.phrases.map((p, i) => (
                <li key={i}>“{p}”</li>
              ))}
            </ul>
          </div>
        )}

        {/* 🔹 Primera aparición */}
        {character.first_appearance_ep && (
          <div className="first-appearance">
            <h3>Primera aparición</h3>
            <p><strong>Episodio:</strong> {character.first_appearance_ep.name}</p>
            <p><strong>Temporada:</strong> {character.first_appearance_ep.season}</p>
            <p><strong>Emitido el:</strong> {character.first_appearance_ep.airdate}</p>
            <p><strong>Sinopsis:</strong> {character.first_appearance_ep.synopsis}</p>
          </div>
        )}

        <Link to="/personajes" className="btn-back">← Volver</Link>
      </div>
    </div>
  );
}
