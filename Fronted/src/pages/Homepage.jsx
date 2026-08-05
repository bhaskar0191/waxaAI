import { useState } from "react";
import axios from "axios";

function Homepage() {
  const [actor, setActor] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRecommendations = async () => {
    if (!actor.trim()) {
      setError("Please enter an actor name.");
      return;
    }
    setError("");
    setLoading(true);
    setMovies([]);

    try {
      const res = await axios.get(
        `${import.meta.env.VITE_BACKEND_URI}/api/recommendations/${actor}`,
        { headers: { "Cache-Control": "no-cache" } }
      );
      if (res.data.length === 0) {
        setError("No recommendations found.");
      } else {
        setMovies(res.data);
      }
    } catch (err) {
      setError("Server error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="font-sans p-8 max-w-xl mx-auto">
      {/* Title */}
      <h1 className="text-center text-3xl font-bold text-gray-100 mb-6">
        🎬 Movie Graph Explorer
      </h1>

      {/* Input + Button */}
      <div className="mb-6">
        <input
          type="text"
          value={actor}
          onChange={(e) => setActor(e.target.value)}
          placeholder="Enter actor name..."
          className="w-full p-3 border border-gray-300 rounded-md mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-800 dark:text-gray-100"
        />
        <button
          onClick={fetchRecommendations}
          className="w-full py-3 bg-blue-600 text-white rounded-md font-semibold hover:bg-blue-700 transition"
        >
          Find Recommendations
        </button>
      </div>

      {/* Loading / Error */}
      {loading && (
        <p className="text-center text-gray-600 dark:text-gray-900">
          Loading recommendations...
        </p>
      )}
      {error && (
        <p className="text-center text-red-600 font-medium">{error}</p>
      )}

      {/* Movie List */}
      <ul className="list-none p-0">
        {movies.map((m, i) => (
          <li
            key={i}
            className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md p-4 mb-3 shadow-sm"
          >
            <strong className="text-gray-900 dark:text-gray-100">
              {m.title}
            </strong>{" "}
            <span className="text-gray-600 dark:text-gray-400">
              ({m.year}) - {m.genre}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Homepage;
