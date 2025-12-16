import React from "react";
import { Code, Github, Settings, Download } from "lucide-react";
import FeatureCard from "../components/FeatureCard";

const HomePage = ({ goToLogin }) => {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-black via-gray-900 to-black">

      {/* HEADER */}
      <header className="p-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Code className="w-8 h-8 text-green-400" />
          <h1 className="text-2xl font-bold text-white">DevScaffold</h1>
        </div>

        <button
          onClick={goToLogin}
          className="px-6 py-2 bg-black hover:bg-gray-900 border border-green-500 rounded-lg text-green-400 hover:text-white"
        >
          Login
        </button>
      </header>

      {/* HERO SECTION */}
      <main className="flex-1 flex items-center justify-center px-6">
        <div className="max-w-4xl text-center">

          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Automate Your Project
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-white">
              Setup in Seconds
            </span>
          </h2>

          <p className="text-xl text-gray-300 mb-8">
            Configure your project with AI prompts, choose your tech stack,
            and instantly generate complete folder structures with boilerplate code.
          </p>

          {/* FEATURES */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            <FeatureCard
              icon={<Github className="w-8 h-8 text-green-400" />}
              title="GitHub Integration"
              description="Auto-create repos and push initial code."
            />

            <FeatureCard
              icon={<Settings className="w-8 h-8 text-green-400" />}
              title="Smart Configuration"
              description="AI-powered customization."
            />

            <FeatureCard
              icon={<Download className="w-8 h-8 text-green-400" />}
              title="Instant Download"
              description="Get your project as a ZIP file."
            />
          </div>

          {/* CALL TO ACTION */}
          <button
            onClick={goToLogin}
            className="mt-10 px-8 py-3 bg-green-600 hover:bg-green-700 rounded-lg text-white text-lg font-medium shadow-lg shadow-green-600/30"
          >
            Get Started
          </button>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
