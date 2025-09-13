const About = () => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">ℹ️ About</h1>
      <p className="text-gray-700 dark:text-gray-300 text-lg">
        ExcelDash is a simple yet powerful data visualization platform. Upload
        Excel sheets, preview your data, and generate insightful charts
        instantly.
      </p>
      <div className="bg-indigo-50 dark:bg-gray-800 p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
          Built with
        </h2>
        <ul className="list-disc pl-6 text-gray-700 dark:text-gray-300 space-y-1">
          <li>React + Vite</li>
          <li>TailwindCSS (Dark Mode ready)</li>
          <li>Recharts for charts</li>
          <li>Django REST API backend</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
