import React, { useState } from "react";
import { X, Save } from "lucide-react";

const SettingsModal = ({ isOpen, onClose, settings, updateSettings }) => {
  const [apiKey, setApiKey] = useState(settings.apiKey || "");
  const [model, setModel] = useState(settings.model || "gpt-4");

  if (!isOpen) return null;

  const handleSave = () => {
    if (!apiKey.trim()) return alert("API Key required");

    updateSettings({ apiKey, model });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-md flex items-center justify-center z-50">

      <div className="bg-black bg-opacity-90 border border-green-600 rounded-xl p-6 w-full max-w-md shadow-xl shadow-green-700/40 relative">

        {/* Close Button */}
        <button
          className="absolute top-4 right-4 text-gray-400 hover:text-green-400 transition"
          onClick={onClose}
        >
          <X className="w-6 h-6" />
        </button>

        <h2 className="text-xl font-bold text-white mb-6">AI Settings</h2>

        {/* API KEY */}
        <label className="text-sm text-gray-300">OpenAI API Key</label>
        <input
          type="password"
          className="w-full mt-2 mb-4 p-3 bg-gray-900 border border-green-700 rounded-lg text-white focus:border-green-500 focus:shadow-[0_0_12px_#22c55e] outline-none transition"
          placeholder="sk-..."
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
        />

        {/* MODEL */}
        <label className="text-sm text-gray-300">AI Model</label>
        <select
          className="w-full mt-2 p-3 bg-gray-900 border border-green-700 rounded-lg text-white focus:border-green-500 focus:shadow-[0_0_12px_#22c55e] outline-none transition"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        >
          <option value="gpt-4">GPT-4</option>
          <option value="gpt-4o">GPT-4o</option>
          <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
        </select>

        {/* Save Button */}
        <button
          className="w-full mt-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg text-white flex items-center justify-center gap-2 shadow-md shadow-green-600/40 transition"
          onClick={handleSave}
        >
          <Save className="w-5 h-5" />
          Save Settings
        </button>
      </div>
    </div>
  );
};

export default SettingsModal;
