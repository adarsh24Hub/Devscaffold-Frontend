import React, { useState } from "react";
import { ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";

const ConfigurationHandler = ({ configData, setConfigData, onNext, onBack }) => {
  const [localConfig, setLocalConfig] = useState(configData);

  const updateField = (field, value) => {
    setLocalConfig({ ...localConfig, [field]: value });
  };

  const toggleFeature = (feature) => {
    const features = localConfig.features || [];
    const updated = features.includes(feature)
      ? features.filter((f) => f !== feature)
      : [...features, feature];

    setLocalConfig({ ...localConfig, features: updated });
  };

  const handleContinue = () => {
    setConfigData(localConfig);
    onNext();
  };

  const availableFeatures = [
    "Authentication",
    "Routing",
    "Database",
    "API Integration",
    "Testing",
    "Docker",
    "Logging",
  ];

  return (
    <div className="bg-black bg-opacity-80 backdrop-blur-sm rounded-xl border border-green-600 p-8 shadow-lg shadow-green-700/20">

      <h2 className="text-2xl font-bold text-white mb-6">Project Configuration</h2>

      {/* Project Name */}
      <label className="block text-sm text-gray-300 mb-2">Project Name</label>
      <input
        value={localConfig.projectName}
        onChange={(e) => updateField("projectName", e.target.value)}
        className="w-full p-3 bg-gray-900 border border-green-700 rounded-lg text-white mb-4"
        placeholder="my-project"
      />

      {/* Description */}
      <label className="block text-sm text-gray-300 mb-2">Description</label>
      <input
        value={localConfig.description}
        onChange={(e) => updateField("description", e.target.value)}
        className="w-full p-3 bg-gray-900 border border-green-700 rounded-lg text-white mb-4"
        placeholder="Short project description"
      />

      {/* Tech */}
      <label className="block text-sm text-gray-300 mb-2">Technology</label>
      <select
        value={localConfig.tech}
        onChange={(e) => updateField("tech", e.target.value)}
        className="w-full p-3 bg-gray-900 border border-green-700 rounded-lg text-white mb-4"
      >
        <option value="react">React</option>
        <option value="nextjs">Next.js</option>
        <option value="express">Express.js</option>
        <option value="django">Django</option>
        <option value="fastapi">FastAPI</option>
      </select>

      {/* Features */}
      <label className="block text-sm text-gray-300 mb-3">Features</label>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {availableFeatures.map((f) => {
          const selected = localConfig.features.includes(f);
          return (
            <button
              key={f}
              onClick={() => toggleFeature(f)}
              className={`p-3 rounded-lg border flex items-center gap-2 text-left transition-all ${
                selected
                  ? "border-green-500 bg-green-900 bg-opacity-40 text-white shadow-md shadow-green-600/20"
                  : "border-gray-700 bg-gray-900 text-gray-400 hover:border-green-600 hover:text-white"
              }`}
            >
              {selected && <CheckCircle2 className="w-4 h-4 text-green-400" />}
              <span>{f}</span>
            </button>
          );
        })}
      </div>

      {/* Back / Next Buttons */}
      <div className="flex gap-4 mt-6">
        
        {/* Back */}
        <button
          onClick={onBack}
          className="flex-1 py-3 bg-gray-800 hover:bg-gray-700 rounded-lg text-white flex items-center justify-center gap-2 border border-green-700"
        >
          <ChevronLeft className="w-5 h-5 text-green-400" />
          Back
        </button>

        {/* Continue */}
        <button
          onClick={handleContinue}
          className="flex-1 py-3 bg-green-600 hover:bg-green-700 rounded-lg text-white flex items-center justify-center gap-2 shadow-md shadow-green-600/40"
        >
          Continue
          <ChevronRight className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
};

export default ConfigurationHandler;
