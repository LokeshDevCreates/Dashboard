import { useState, useEffect, useMemo } from "react";
import axios from "axios";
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

  // --- State ---
  const [data, setData] = useState([]);
  const [fileId, setFileId] = useState(null);
  const [selectedCountry, setSelectedCountry] = useState(null);
  console.log(fileId)
  // --- Load saved fileId ---
  useEffect(() => {
    const savedId = localStorage.getItem("excelFileId");
    if (savedId) {
      fetchExcelData(savedId);
    }
  }, []);

  // --- Fetch Excel data ---
  const fetchExcelData = async (id) => {
    try {
      const token = localStorage.getItem("access");
      const res = await axios.get(`http://127.0.0.1:8000/api/get-excel/${id}/`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res?.data?.data && Array.isArray(res.data.data)) {
        setData(res.data.data);
        setFileId(id);

        if (!selectedCountry && res.data.data.length > 0) {
          setSelectedCountry(res.data.data[0]?.Country ?? null);
        }
      }
    } catch (err) {
      console.error("Failed to fetch Excel data", err);
      localStorage.removeItem("excelFileId");
    }
  };

  // --- Handle upload ---
  const handleDataUpload = (uploaded) => {
    if (!uploaded) return;
    const uploadedData = uploaded.data ?? uploaded;
    if (!Array.isArray(uploadedData)) return;

    setData(uploadedData);
    setFileId(uploaded.id ?? localStorage.getItem("excelFileId"));

    if (!selectedCountry && uploadedData.length > 0) {
      setSelectedCountry(uploadedData[0]?.Country ?? null);
    }

    if (uploaded.id) {
      localStorage.setItem("excelFileId", uploaded.id);
    }
  };

  // --- Export CSV ---
  const handleExport = () => {
    if (!data.length) return;
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [Object.keys(data[0]).join(","), ...data.map((row) => Object.values(row).join(","))].join("\n");
    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "export.csv";
    link.click();
  };

  // --- Derived values ---
  const categories = data.length ? Object.keys(data[0]).filter((k) => k !== "Country" && k !== "Year") : [];

  const lineData = useMemo(() => {
    if (!selectedCountry || !categories.length) return [];
    const row = data.find((d) => d.Country === selectedCountry);
    return categories.map((cat) => ({ Category: cat, Value: row?.[cat] ?? 0 }));
  }, [data, selectedCountry, categories]);

  const pieData = lineData;

  if (!user) {
    return (
      <div className="max-w-4xl mx-auto p-6 text-center">
        <h2 className="text-xl font-bold text-red-600 dark:text-red-400">
          Please login to access the dashboard
        </h2>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-10">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        📊 Professional Data Dashboard
      </h1>

      {/* Upload Section */}
      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-10 text-center bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-gray-800 dark:to-gray-900 shadow-md">
        <ExcelUploader onDataUpload={handleDataUpload} />
      </div>

      {/* Show data + charts */}
      {data.length > 0 && (
        <div className="space-y-12">
          {/* Country Selector */}
          <div className="flex justify-end">
            <select
              value={selectedCountry ?? ""}
              onChange={(e) => setSelectedCountry(e.target.value)}
              className="px-4 py-2 rounded-lg bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 shadow"
            >
              {data.map((d, idx) => (
                <option key={idx} value={d.Country}>
                  {d.Country}
                </option>
              ))}
            </select>
          </div>

          {/* Data Table */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
                Data Table (first 10 rows)
              </h2>
              <button
                onClick={handleExport}
                className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg shadow hover:bg-indigo-700"
              >
                Export CSV
              </button>
            </div>
            <div className="overflow-x-auto overflow-y-auto max-h-96 rounded-lg shadow border border-gray-200 dark:border-gray-700">
              <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
                <thead className="bg-indigo-600 text-white sticky top-0">
                  <tr>
                    {Object.keys(data[0]).map((key) => (
                      <th key={key} className="px-4 py-2 text-sm font-semibold text-center">
                        {key}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800 bg-white dark:bg-gray-900">
                  {data.slice(0, 10).map((row, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 dark:hover:bg-gray-800">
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

          {/* Charts Section */}
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200">
            Visualizations for {selectedCountry}
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Bar Chart */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-indigo-600 dark:text-indigo-400 mb-4">
                📍 Category Scores
              </h3>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                  <XAxis dataKey="Category" angle={-30} textAnchor="end" interval={0} height={80} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="Value" fill="#6366F1" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Line Chart */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6">
              <h3 className="text-lg font-semibold text-green-600 dark:text-green-400 mb-4">
                📈 Trend Across Categories
              </h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={lineData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                  <XAxis dataKey="Category" angle={-30} textAnchor="end" interval={0} height={80} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="Value" stroke="#10B981" strokeWidth={3} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            {/* Pie Chart */}
            <div className="bg-white dark:bg-gray-900 rounded-xl shadow-lg p-6 col-span-1 lg:col-span-2">
              <h3 className="text-lg font-semibold text-pink-600 dark:text-pink-400 mb-4">
                🎯 Proportion by Category
              </h3>
              <ResponsiveContainer width="100%" height={400}>
                <PieChart>
                  <Pie
                    data={pieData}
                    dataKey="Value"
                    nameKey="Category"
                    cx="50%"
                    cy="50%"
                    outerRadius={150}
                    fill="#6366F1"
                    label
                  >
                    {pieData.map((_, index) => (
                      <Cell
                        key={index}
                        fill={[
                          "#6366F1",
                          "#10B981",
                          "#F59E0B",
                          "#EF4444",
                          "#3B82F6",
                          "#8B5CF6",
                          "#EC4899",
                          "#14B8A6",
                        ][index % 8]}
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
