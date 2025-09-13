import useTheme from "../hooks/useTheme";

const Settings = () => {
  const { darkMode, setDarkMode } = useTheme();

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
        ⚙️ Settings
      </h1>

      {/* Theme Toggle */}
      <div className="flex items-center justify-between p-4 bg-white dark:bg-gray-900 rounded-lg shadow">
        <span className="text-gray-700 dark:text-gray-300 font-medium">
          Theme
        </span>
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
    </div>
  );
};

export default Settings;
