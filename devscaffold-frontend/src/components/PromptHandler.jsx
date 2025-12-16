import React, { useState, useEffect } from "react";
import { ChevronRight, Loader2, FileCode } from "lucide-react";

const MODEL_LIST = [
  { label: "Gemini 2.0 Flash", value: "gemini-2.0-flash" },
  { label: "Gemini 2.0 Pro", value: "gemini-2.0-pro" },
  { label: "GPT-4o", value: "gpt-4o" },
  { label: "GPT-4.1 Mini", value: "gpt-4.1-mini" },
  { label: "DeepSeek Coder", value: "deepseek-coder" }
];

export default function PromptHandler({ onNext, setConfigData }) {
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [apiHistory, setApiHistory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* ------- LOAD DEFAULT MODEL & API KEY ------- */
  useEffect(() => {
    const savedHistory = JSON.parse(localStorage.getItem("api_history") || "[]");
    const defaultModel = localStorage.getItem("default_model");
    const defaultKey = localStorage.getItem("default_api_key");

    setApiHistory(savedHistory);

    if (defaultModel) setModel(defaultModel);
    if (defaultKey) {
      setApiKey(defaultKey);

      if (!savedHistory.some(h => h.key === defaultKey)) {
        const entry = { key: defaultKey, timestamp: Date.now() };
        const updated = [...savedHistory, entry];
        setApiHistory(updated);
        localStorage.setItem("api_history", JSON.stringify(updated));
      }
    }
  }, []);

  /* ------- ADD API KEY ------- */
  const addApiKey = () => {
    if (!apiKey.trim()) return;

    const exists = apiHistory.some(h => h.key === apiKey);
    if (!exists) {
      const entry = { key: apiKey, timestamp: Date.now() };
      const updated = [...apiHistory, entry];
      setApiHistory(updated);
      localStorage.setItem("api_history", JSON.stringify(updated));
    }

    setApiKey("");
  };

  /* ------- DELETE KEY ------- */
  const deleteKey = (timestamp) => {
    const updated = apiHistory.filter(k => k.timestamp !== timestamp);
    setApiHistory(updated);
    localStorage.setItem("api_history", JSON.stringify(updated));
  };

  /* ------- NEXT ------- */
  const handleNext = () => {
    if (!prompt.trim()) return setError("Prompt required");
    if (!model) return setError("Select model");
    if (!apiKey) return setError("API key required");

    localStorage.setItem("default_model", model);
    localStorage.setItem("default_api_key", apiKey);

    setConfigData({ prompt, model, apiKey });
    onNext();
  };

  return (
    <div className="min-h-screen bg-black text-white px-8">

      <h1 className="text-3xl font-bold pt-6">Build Your Project</h1>

      {/* PROMPT SECTION */}
      <div className="mt-6">
        <label className="text-sm">Project Prompt</label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your project idea…"
          className="w-full h-40 bg-zinc-900 border border-green-700 p-4 rounded mt-2"
        />
        {error && <p className="text-red-400 mt-2">{error}</p>}
      </div>

      {/* MODEL + API INPUT SECTION */}
      <div className="flex gap-10 mt-10">

        {/* LEFT SIDE INPUTS */}
        <div className="flex-1">

          {/* MODEL SELECT */}
          <div className="border border-green-700 p-4 rounded max-w-md">
            <label className="text-sm">AI Model</label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full bg-zinc-900 border border-green-700 p-3 rounded mt-2"
            >
              <option value="">Select model…</option>
              {MODEL_LIST.map((m) => (
                <option key={m.value} value={m.value}>{m.label}</option>
              ))}
            </select>
          </div>

          {/* API KEY INPUT */}
          <div className="border border-green-700 p-4 rounded max-w-md mt-6">
            <label className="text-sm">API Key</label>
            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter API Key..."
              className="w-full bg-zinc-900 border border-green-700 p-3 rounded mt-2"
            />

            <button
              onClick={addApiKey}
              className="mt-3 px-4 py-2 bg-green-600 hover:bg-green-700 rounded text-sm font-semibold"
            >
              + Add API Key
            </button>

            {/* Saved Keys Under Input */}
            <div className="mt-4">
              <p className="text-sm text-gray-300 mb-1">Saved Keys</p>

              {apiHistory.length === 0 && (
                <p className="text-gray-500 text-sm">No saved keys yet.</p>
              )}

              {apiHistory.map((entry) => (
                <div key={entry.timestamp} className="bg-zinc-800 p-2 rounded flex justify-between items-center mt-1">
                  <span
                    className="cursor-pointer truncate"
                    onClick={() => setApiKey(entry.key)}
                  >
                    {entry.key.slice(0, 12)}...
                  </span>
                  <button className="text-red-400" onClick={() => deleteKey(entry.timestamp)}>❌</button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT SIDE BOTTOM SUMMARY BOX */}
        <div className="w-80 bg-zinc-900 border border-green-700 rounded p-4 h-max mt-auto">

          <h2 className="text-lg font-semibold mb-3">Summary</h2>

          <div className="mb-4">
            <p className="text-gray-400 text-sm">Selected Model</p>
            <p className="text-white">{model || "Not Selected"}</p>
          </div>

          <div className="mb-4">
            <p className="text-gray-400 text-sm">Selected API Key</p>
            <p className="text-white">
              {apiKey ? apiKey.slice(0, 10) + "..." : "Not Selected"}
            </p>
          </div>

          <div>
            <p className="text-gray-400 text-sm mb-1">API Key History</p>
            {apiHistory.map((entry) => (
              <div
                key={entry.timestamp}
                className="bg-zinc-800 p-2 rounded text-sm truncate mt-1"
              >
                {entry.key.slice(0, 10)}...
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* NEXT BUTTON */}
      <button
        onClick={handleNext}
        disabled={loading}
        className="mt-10 w-full max-w-lg mx-auto py-3 bg-green-600 hover:bg-green-700 rounded flex items-center justify-center gap-2 font-medium"
      >
        {loading ? (
          <><Loader2 className="animate-spin" />Processing…</>
        ) : (
          <><FileCode />Next <ChevronRight /></>
        )}
      </button>
    </div>
  );
}
