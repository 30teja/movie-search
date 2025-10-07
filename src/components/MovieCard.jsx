export default function MovieCard({ movie }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-3 text-center hover:shadow-xl transition">
      <img src={movie.poster} alt={movie.title} className="w-full rounded" />
      <h2 className="text-lg font-semibold mt-2">{movie.title}</h2>
      <p className="text-gray-600">{movie.year}</p>
    </div>
  );
}
