import { Link } from "react-router-dom";

function Navbar() {
  const toggleDarkMode = () => {
    document.documentElement.classList.toggle("dark");
  };

  return (
    <nav className="flex items-center justify-between px-6 py-4 shadow-md bg-gray-50 dark:bg-gray-900">
      {/* Title */}
      <h1 className="text-2xl font-bold text-blue-600 dark:text-blue-400">
        🎬 Movie Graph Explorer
      </h1>

      {/* Links */}
      <ul className="flex space-x-6 text-gray-900 dark:text-gray-100 font-medium">
        <li><Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400">Home</Link></li>
        <li><Link to="/content" className="hover:text-blue-600 dark:hover:text-blue-400">Content</Link></li>
        <li><Link to="/movies" className="hover:text-blue-600 dark:hover:text-blue-400">Movies</Link></li>
        <li><Link to="/login" className="hover:text-blue-600 dark:hover:text-blue-400">Login</Link></li>
      </ul>

      {/* Dark Mode Toggle */}
      <button
        onClick={toggleDarkMode}
        className="px-3 py-1 rounded-md border border-gray-400 dark:border-gray-600 
                   bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-200 
                   hover:bg-gray-200 dark:hover:bg-gray-700 transition"
      >
        Dark 
      </button>
    </nav>
  );
}

export default Navbar;
