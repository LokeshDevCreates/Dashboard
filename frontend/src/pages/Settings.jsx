import useTheme from "../hooks/useTheme";
import { useAuth } from "../auth/useAuth";

const Settings = () => {
  const { darkMode, setDarkMode } = useTheme();
  const { user, logout } = useAuth();

  return (
    <div className="max-w-4xl mx-auto p-8 space-y-10">
      {/* Title */}
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        ⚙️ Settings
      </h1>

      {/* Profile Section */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow space-y-4">
        <h2 className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400">
          👤 Profile
        </h2>
        {user ? (
          <div className="space-y-2 text-gray-700 dark:text-gray-300">
            <p>
              <span className="font-medium">Email:</span> {user.email || "N/A"}
            </p>
            <button
              onClick={logout}
              className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700"
            >
              🚪 Logout
            </button>
          </div>
        ) : (
          <p className="text-gray-600 dark:text-gray-400">Not logged in</p>
        )}
      </div>

      {/* Theme Section */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
          🎨 Theme
        </h2>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className={`px-4 py-2 rounded-lg transition font-semibold ${
            darkMode
              ? "bg-yellow-400 text-gray-900"
              : "bg-gray-800 text-white hover:bg-gray-700"
          }`}
        >
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </div>

      {/* Preferences Section */}
      <div className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow space-y-4">
        <h2 className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400">
          🔧 Preferences
        </h2>
        <ul className="space-y-2 text-gray-700 dark:text-gray-300">
          <li>✅ Save uploaded Excel files for future sessions</li>
          <li>✅ Enable quick CSV export</li>
          <li>✅ Remember last used sheet</li>
        </ul>
        <button className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700">
          Save Preferences
        </button>
      </div>

    </div>
  );
};

export default Settings;
