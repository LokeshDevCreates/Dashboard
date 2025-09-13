import { useState } from "react";
import ExcelUploader from "../components/ExcelUploader";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  CartesianGrid,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useAuth } from "../auth/useAuth";

const Dashboard = () => {
  const { user } = useAuth();
  const [data, setData] = useState([]);

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <h2 className="text-xl font-bold text-red-600 dark:text-red-400">
          Please login to access the dashboard
        </h2>
      </div>
    );
  }

  const handleExport = () => {
    if (data.length === 0) return;
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [Object.keys(data[0]).join(","), ...data.map((row) => Object.values(row).join(","))].join("\n");
    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "export.csv";
    link.click();
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-10">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
        Excel Data Visualization
      </h1>

      {/* Upload Section */}
      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center bg-gray-50 dark:bg-gray-800">
        <ExcelUploader onDataUpload={setData} />
      </div>

      {/* Show data + charts */}
      {data.length > 0 && (
        <div className="space-y-12">
          {/* Table */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
                Data Table
              </h2>
              <button
                onClick={handleExport}
                className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg shadow hover:bg-indigo-700"
              >
                Export
              </button>
            </div>
            <div className="overflow-x-auto rounded-lg shadow border border-gray-200 dark:border-gray-700">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-indigo-600 text-white">
                  <tr>
                    {Object.keys(data[0]).map((key) => (
                      <th
                        key={key}
                        className="px-4 py-2 text-sm font-semibold text-center"
                      >
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800 bg-white dark:bg-gray-900">
                  {data.slice(0, 5).map((row, idx) => (
                    <tr
                      key={idx}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800"
                    >
                      {Object.values(row).map((val, i) => (
                        <td
                          key={i}
                          className="px-4 py-2 text-sm text-gray-700 dark:text-gray-300 text-center"
                        >
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Visualizations */}
          <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
            Visualizations
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Bar Chart */}
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-4">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                Sales by Region
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey={Object.keys(data[0])[0]} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey={Object.keys(data[0])[1]} fill="#6366F1" />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Line Chart */}
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-4">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                Monthly Revenue
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey={Object.keys(data[0])[0]} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey={Object.keys(data[0])[1]}
                    stroke="#6366F1"
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-white dark:bg-gray-900 rounded-lg shadow p-4 col-span-1 md:col-span-2">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200 mb-2">
                Acquisition Channel
              </h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={data}
                    dataKey={Object.keys(data[0])[1]}
                    nameKey={Object.keys(data[0])[0]}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#6366F1"
                    label
                  >
                    {data.map((entry, index) => (
                      <Cell
                        key={index}
                        fill={[
                          "#6366F1",
                          "#10B981",
                          "#F59E0B",
                          "#EF4444",
                        ][index % 4]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
