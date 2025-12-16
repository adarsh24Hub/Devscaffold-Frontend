import React, { useState, useEffect } from "react";

import HomePage from "./pages/HomePage";
import LoginPage from "./components/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";

const App = () => {
  const [currentPage, setCurrentPage] = useState("home");
  const [user, setUser] = useState(null);

  // Auto-login from localStorage
  useEffect(() => {
    const stored = localStorage.getItem("devscaffold_user");
    if (stored) {
      setUser(JSON.parse(stored));
      setCurrentPage("dashboard");
    }
  }, []);

  // Handle login
  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem("devscaffold_user", JSON.stringify(userData));
    setCurrentPage("dashboard");
  };

  // Handle logout
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("devscaffold_user");
    setCurrentPage("home");
  };

  return (
    <div className="min-h-screen bg-gray-900">

      {/* HOME PAGE */}
      {currentPage === "home" && (
        <HomePage goToLogin={() => setCurrentPage("login")} />
      )}

      {/* LOGIN PAGE */}
      {currentPage === "login" && (
        <LoginPage onLogin={handleLogin} />
      )}

      {/* DASHBOARD PAGE */}
      {currentPage === "dashboard" && (
        <DashboardPage
          user={user}
          onLogout={handleLogout}
          goToProfile={() => setCurrentPage("profile")}   // <-- NEW
        />
      )}

      {/* PROFILE PAGE */}
      {currentPage === "profile" && (
        <ProfilePage
          user={user}
          onLogout={handleLogout}
          goBack={() => setCurrentPage("dashboard")}      // <-- NEW
        />
      )}

    </div>
  );
};

export default App;
