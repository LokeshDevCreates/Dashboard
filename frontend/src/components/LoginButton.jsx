// src/components/LoginButton.jsx
import React from "react";

const LoginButton = () => {
  const handleLogin = async () => {
    const res = await fetch("http://localhost:8000/api/auth/login/");
    const data = await res.json();
    window.location.href = data.auth_url;
  };

  return (
    <button
      onClick={handleLogin}
      className="px-4 py-2 bg-blue-600 text-white rounded"
    >
      Login
    </button>
  );
};

export default LoginButton;
