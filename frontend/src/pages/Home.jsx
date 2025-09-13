// src/pages/Home.jsx
import React, { useContext } from "react";
import { useAuth } from "../auth/useAuth";
import LoginButton from "../components/LoginButton";
import AuthMessageContext from "../auth/AuthMessageContext";

const Home = () => {
  const { user } = useAuth();
  const { message, setMessage } = useContext(AuthMessageContext);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col items-center justify-center px-4">
      {/* Alert if redirected */}
      {message && (
        <div className="mb-6 w-full max-w-2xl bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 rounded shadow">
          <div className="flex justify-between items-center">
            <span>{message}</span>
            <button
              onClick={() => setMessage(null)}
              className="ml-4 text-sm text-yellow-600 underline"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Hero */}
      <section className="max-w-4xl text-center">
        <h1 className="text-5xl font-extrabold text-gray-900 dark:text-white leading-tight">
          Transform Excel Data into{" "}
          <span className="text-indigo-600 dark:text-indigo-400">Insights</span>
        </h1>
        <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
          Upload Excel files and get instant dashboards with interactive charts,
          summaries, and trends. Perfect for teams, analysts, and business
          owners.
        </p>

        {/* CTA */}
        <div className="mt-10">
          {!user ? (
            <LoginButton />
          ) : (
            <p className="text-green-600 dark:text-green-400 font-medium">
              ✅ Logged in as {user.name} ({user.email})
            </p>
          )}
        </div>
      </section>

      {/* Features */}
      <section className="mt-20 grid gap-8 md:grid-cols-3 max-w-6xl">
        {[
          {
            title: "📊 Interactive Charts",
            desc: "Turn raw Excel data into meaningful visualizations instantly.",
          },
          {
            title: "⚡ Fast Uploads",
            desc: "Upload spreadsheets securely with enterprise-grade speed.",
          },
          {
            title: "🔒 Secure",
            desc: "Your files and data are encrypted and stored securely.",
          },
        ].map((feature, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-8 text-center hover:shadow-xl hover:-translate-y-1 transition transform"
          >
            <h3 className="text-xl font-semibold text-indigo-600 dark:text-indigo-400">
              {feature.title}
            </h3>
            <p className="mt-3 text-gray-600 dark:text-gray-300">
              {feature.desc}
            </p>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="mt-20 text-gray-500 dark:text-gray-400 text-sm">
        © {new Date().getFullYear()} ExcelDash. Built for smarter data insights.
      </footer>
    </div>
  );
};

export default Home;
