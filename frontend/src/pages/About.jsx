const About = () => {
  return (
    <div className="max-w-5xl mx-auto p-8 space-y-10">
      {/* Title */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-extrabold text-gray-900 dark:text-white">
          ℹ️ About <span className="text-indigo-600 dark:text-indigo-400">ExcelDash</span>
        </h1>
        <p className="text-gray-600 dark:text-gray-300 text-lg max-w-2xl mx-auto">
          ExcelDash is a simple yet powerful data visualization platform that lets you
          upload Excel files, explore your data, and transform numbers into actionable insights
          with interactive charts.
        </p>
      </div>

      {/* Features Section */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-6 space-y-4">
          <h2 className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400">
            🚀 Key Features
          </h2>
          <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
            <li>Upload Excel files and parse them instantly</li>
            <li>Preview and clean data before visualization</li>
            <li>Generate bar, line, and pie charts in one click</li>
            <li>Export processed data to CSV anytime</li>
            <li>Secure authentication with Microsoft login (OAuth2)</li>
          </ul>
        </div>

        {/* Tech Stack Section */}
        <div className="bg-indigo-50 dark:bg-gray-800 rounded-xl shadow p-6 space-y-4">
          <h2 className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400">
            🛠️ Built With
          </h2>
          <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
            <li>⚛️ React + Vite for a blazing-fast frontend</li>
            <li>🎨 TailwindCSS with Dark Mode support</li>
            <li>📊 Recharts for interactive visualizations</li>
            <li>🐍 Django REST Framework backend</li>
            <li>🐘 PostgreSQL for secure data storage</li>
          </ul>
        </div>
      </div>

      {/* Why ExcelDash Section */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400">
          💡 Why ExcelDash?
        </h2>
        <p className="text-gray-700 dark:text-gray-300">
          Many professionals rely on Excel, but visualizing and sharing data insights
          can be slow and cumbersome. ExcelDash bridges this gap by providing:
        </p>
        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
          <li>Instant dashboards without manual chart creation</li>
          <li>Secure storage & access control for uploaded files</li>
          <li>Cross-device accessibility via the web</li>
          <li>A modern UI that works in both light & dark mode</li>
        </ul>
      </div>

      {/* Roadmap Section */}
      <div className="bg-indigo-50 dark:bg-gray-800 rounded-xl shadow p-6 space-y-4">
        <h2 className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400">
          📅 Roadmap
        </h2>
        <p className="text-gray-700 dark:text-gray-300">
          We're continuously improving ExcelDash. Upcoming features include:
        </p>
        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-2">
          <li>📈 Advanced chart types (scatter, radar, heatmaps)</li>
          <li>🤝 Team collaboration and shared dashboards</li>
          <li>⚡ Real-time updates for live data sources</li>
          <li>🔗 API integrations (Google Sheets, PowerBI, etc.)</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
