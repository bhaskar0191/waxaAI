
const Movies = ({ movies = [] }) => {
  return (
    <section className="p-8 max-w-5xl mx-auto">
      <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100 mb-6">
        🎬 Recommended Movies
      </h2>
      {movies.length === 0 ? (
        <p className="text-gray-500 dark:text-gray-400">No movies found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {movies.map((m, i) => (
            <div
              key={i}
              className="bg-white dark:bg-gray-800 shadow-md rounded-lg p-4 hover:shadow-lg transition"
            >
              <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100">
                {m.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                {m.year} • {m.genre}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
export default Movies;