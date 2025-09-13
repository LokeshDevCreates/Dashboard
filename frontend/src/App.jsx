// src/App.jsx
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";
import About from "./pages/About";
import Callback from "./pages/Callback";
import ThemeProvider from "./context/ThemeProvider";
import { AuthProvider } from "./auth/AuthProvider";
import { MsalProvider } from "@azure/msal-react";
import { msalInstance } from "./msalConfig";
import ProtectedRoute from "./auth/ProtectedRoute";

function App() {
  return (
    <MsalProvider instance={msalInstance}>
      <Router>
        <AuthProvider>
          <ThemeProvider>
            <div className="bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors">
              <Navbar />
              <main className="py-8">
                <Routes>
                  {/* Public */}
                  <Route path="/" element={<Home />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/callback" element={<Callback />} />
                  <Route path="/settings" element={<Settings />} />
                  {/* Protected */}
                  <Route
                    path="/dashboard"
                    element={
                      <ProtectedRoute>
                        <Dashboard />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </main>
            </div>
          </ThemeProvider>
        </AuthProvider>
      </Router>
    </MsalProvider>
  );
}

export default App;
