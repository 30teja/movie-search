import { useState, useEffect } from "react";
import NavBar from "../components/NavBar";
import MovieList from "../components/MovieList";

export default function Home() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("/mock-data.json")
      .then((res) => res.json())
      .then((data) => setMovies(data.movies));
  }, []);

  const filtered = movies.filter((m) =>
    m.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100">
      <NavBar search={search} setSearch={setSearch} />
      <main className="p-6 max-w-6xl mx-auto">
        <MovieList movies={filtered} />
      </main>
    </div>
  );
}
