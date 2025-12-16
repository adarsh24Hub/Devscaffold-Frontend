import React, { useState } from "react";
import { Github, Loader2, Code } from "lucide-react";

const LoginPage = ({ onLogin }) => {
  const [loading, setLoading] = useState(false);

  const handleGitHubLogin = () => {
    setLoading(true);

    setTimeout(() => {
      const user = {
        id: "user_" + Date.now(),
        name: "Adarsh",
        username: "user",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=GitHubUser",
        email: "adarsh@example.com",
      };

      onLogin(user);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-black flex flex-col items-center text-white px-6">

      {/* Header */}
      <header className="w-full flex justify-between items-center p-6">
        <div className="flex items-center gap-2">
          <Code className="w-8 h-8 text-green-400" />
          <h1 className="text-2xl font-bold text-white">DevScaffold</h1>
        </div>
      </header>

      {/* Card */}
      <div className="mt-24 bg-gray-900 p-8 rounded-xl w-full max-w-md border border-green-500 shadow-lg shadow-green-600/20">
        <h2 className="text-2xl font-bold mb-6 text-white text-center">
          Sign in with GitHub
        </h2>

        <button
          onClick={handleGitHubLogin}
          disabled={loading}
          className="w-full py-3 bg-green-600 hover:bg-green-700 rounded-lg flex items-center justify-center gap-3 text-white text-lg font-medium disabled:opacity-50 transition-all shadow-md shadow-green-500/30"
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Connecting to GitHub…
            </>
          ) : (
            <>
              <Github className="w-5 h-5 text-white" />
              Continue with GitHub
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default LoginPage;
