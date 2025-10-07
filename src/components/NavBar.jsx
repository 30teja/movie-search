export default function NavBar({ search, setSearch }) {
  return (
    <nav className="w-full bg-indigo-700 text-white px-6 py-3 flex justify-between items-center shadow-md">
      <h1 className="text-xl font-bold">🎬 Movie Finder</h1>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search movies..."
        className="px-3 py-1 rounded text-black"
      />
    </nav>
  );
}
