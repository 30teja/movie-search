import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function MovieDetails() {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    fetch("/mock-data.json")
      .then((res) => res.json())
      .then((data) => {
        const found = data.movies.find((m) => m.id === id);
        setMovie(found);
      });
  }, [id]);

  if (!movie) {
    return <p className="text-center mt-6">Movie not found 😢</p>;
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6">
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md text-center">
        <img src={movie.poster} alt={movie.title} className="w-full rounded" />
        <h1 className="text-2xl font-bold mt-4">{movie.title}</h1>
        <p className="text-gray-600 mt-2">Year: {movie.year}</p>
        <Link
          to="/"
          className="inline-block mt-6 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
        >
          🔙 Back to Home
        </Link>
      </div>
    </div>
  );
}
