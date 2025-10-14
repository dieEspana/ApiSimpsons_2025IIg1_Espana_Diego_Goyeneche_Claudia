import { useEffect, useState, useMemo } from "react";
import EpisodeCard from "../components/EpisodeCard";
import Pagination from "../components/Pagination";
import Loader from "../components/Loader";
import "../CSS/Episodes.css";

export default function Episodes() {
  const [episodes, setEpisodes] = useState([]);
  const [filteredEpisodes, setFilteredEpisodes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [season, setSeason] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  // 🔹 Límite de episodios por página (local)
  const episodesPerPage = 20;

  // 🧠 useMemo para cachear los datos entre renders
  const allEpisodes = useMemo(() => episodes, [episodes]);

  // ✅ Cargar TODOS los episodios solo una vez
  useEffect(() => {
    const fetchAllEpisodes = async () => {
      setLoading(true);
      try {
        let all = [];
        const maxPages = 20; // 🔹 20 páginas suelen cubrir todas las temporadas

        // 🔹 Carga en paralelo para acelerar
        const requests = Array.from({ length: maxPages }, (_, i) =>
          fetch(`https://thesimpsonsapi.com/api/episodes?page=${i + 1}`).then((res) =>
            res.json()
          )
        );

        const results = await Promise.allSettled(requests);

        results.forEach((result) => {
          if (result.status === "fulfilled") {
            const data = result.value.results || result.value;
            if (Array.isArray(data)) all.push(...data);
          }
        });

        // 🔹 Quitar duplicados (por si se repiten en la API)
        const uniqueEpisodes = Array.from(
          new Map(all.map((ep) => [ep.id, ep])).values()
        );

        setEpisodes(uniqueEpisodes);
        setLoading(false);
      } catch (error) {
        console.error("Error al cargar episodios:", error);
        setEpisodes([]);
        setLoading(false);
      }
    };

    fetchAllEpisodes();
  }, []);

  // 🔹 Filtros combinados: temporada + búsqueda
  useEffect(() => {
    let filtered = [...allEpisodes];

    if (season) {
      filtered = filtered.filter(
        (ep) => String(ep.season) === String(season)
      );
    }

    if (searchQuery) {
      filtered = filtered.filter((ep) =>
        ep.name?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setFilteredEpisodes(filtered);
    setCurrentPage(1); // Reinicia la paginación
  }, [season, searchQuery, allEpisodes]);

  // 🔹 Paginación local
  const indexOfLast = currentPage * episodesPerPage;
  const indexOfFirst = indexOfLast - episodesPerPage;
  const currentEpisodes = filteredEpisodes.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(filteredEpisodes.length / episodesPerPage);

  // 🔹 Manejadores
  const handleSearchInputChange = (e) => setSearchInput(e.target.value);
  const handleSearchSubmit = () => setSearchQuery(searchInput.trim());
  const handleSeasonChange = (e) => setSeason(e.target.value);
  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);

  if (loading) return <Loader />;

  return (
    <div className="episodes-bg">
      <div className="episodes-container">
        <h2>Episodios de Los Simpsons</h2>

        {/* 🔍 Buscador + filtro */}
        <div className="filters-container">
          <div className="search-container">
            <input
              type="text"
              placeholder="Buscar por nombre..."
              value={searchInput}
              onChange={handleSearchInputChange}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearchSubmit();
              }}
              className="search-input"
            />
            <button className="btn-search" onClick={handleSearchSubmit}>
              Buscar
            </button>
          </div>

          <div className="search-container">
            <select
              value={season}
              onChange={handleSeasonChange}
              className="search-input"
            >
              <option value="">Todas las temporadas</option>
              {Array.from({ length: 34 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  Temporada {i + 1}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* 🎬 Grid de episodios */}
        <div className="episodes-grid fade-in">
          {currentEpisodes.length > 0 ? (
            currentEpisodes.map((ep) => (
              <EpisodeCard key={ep.id || ep._id} episode={ep} />
            ))
          ) : (
            <p
              style={{
                textAlign: "center",
                color: "#fff",
                fontWeight: "bold",
              }}
            >
              No se encontraron episodios.
            </p>
          )}
        </div>

        {/* 📄 Paginación */}
        {totalPages > 1 && (
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
}
