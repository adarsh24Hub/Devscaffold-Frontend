import React, { useState } from "react";
import { X, Trash2, LogOut, Save } from "lucide-react";

/* MODEL OPTIONS */
const MODEL_LIST = [
  { label: "Gemini 2.0 Flash", value: "gemini-2.0-flash" },
  { label: "Gemini 2.0 Pro", value: "gemini-2.0-pro" },
  { label: "Gemini 1.5 Flash", value: "gemini-1.5-flash" },
  { label: "Gemini 1.5 Pro", value: "gemini-1.5-pro" },

  { label: "GPT-4o", value: "gpt-4o" },
  { label: "GPT-4.1 Mini", value: "gpt-4.1-mini" },
  { label: "GPT-o1", value: "gpt-o1" },
  { label: "GPT-o3 Mini", value: "gpt-o3-mini" },

  { label: "DeepSeek Coder", value: "deepseek-coder" },
  { label: "Mistral Small", value: "mistral-small" },

  { label: "Llama 3.1 Free", value: "llama3.1-free" },
  { label: "Phi-3 Mini Free", value: "phi3-free" },
];

const loadHistory = () =>
  JSON.parse(localStorage.getItem("api_history") || "[]");

const saveHistory = (h) =>
  localStorage.setItem("api_history", JSON.stringify(h));

export default function ProfilePage({ user, onLogout, goBack }) {
  const [globalModel, setGlobalModel] = useState("");
  const [newApiKey, setNewApiKey] = useState("");
  const [history, setHistory] = useState(loadHistory());

  const [showSavePopup, setShowSavePopup] = useState(false);
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  /* ---------------- SAVE + ADD NEW (MULTIPLE API KEYS) ---------------- */
  const saveAndAddNew = () => {
    if (!newApiKey.trim() || !globalModel.trim()) return;

    const entry = {
      key: newApiKey,
      model: globalModel,
      timestamp: Date.now(),
    };

    const updated = [...history, entry];
    setHistory(updated);
    saveHistory(updated);

    setNewApiKey(""); // clear input for adding new key
  };

  /* ---------------- DELETE HISTORY ENTRY ---------------- */
  const deleteEntry = (timestamp) => {
    const updated = history.filter((e) => e.timestamp !== timestamp);
    setHistory(updated);
    saveHistory(updated);
  };

  /* ---------------- SAVE SETTINGS ---------------- */
  const saveSettings = () => {
    setShowSavePopup(true);
    setTimeout(() => setShowSavePopup(false), 2000);
  };

  /* ---------------- LOGOUT CONFIRM ---------------- */
  const confirmLogout = () => setShowLogoutPopup(true);
  const finalLogout = () => {
    setShowLogoutPopup(false);
    onLogout();
  };

  return (
    <div className="min-h-screen bg-black text-white p-8 relative">

      {/* TOP BAR */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-semibold">Profile Settings</h1>

        <button
          onClick={goBack}
          className="text-gray-400 hover:text-red-400 transition flex items-center gap-2"
        >
          <X /> Close
        </button>
      </div>

      {/* USER INFO */}
      <div className="flex items-center gap-6 mb-10">
        <img
          src={user.avatar}
          className="w-20 h-20 rounded-full border border-green-600 shadow-lg"
          alt="avatar"
        />
        <div>
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-gray-400">{user.email}</p>
        </div>
      </div>

      {/* MODEL SELECT */}
      <div className="border border-green-700 rounded-lg p-5 mb-8">
        <h3 className="text-lg font-medium mb-3">Default AI Model</h3>

        <select
          value={globalModel}
          onChange={(e) => setGlobalModel(e.target.value)}
          className="w-full bg-zinc-900 border border-green-700 p-3 rounded cursor-pointer"
        >
          <option value="">Select model…</option>
          {MODEL_LIST.map((m) => (
            <option key={m.value} value={m.value}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      {/* ADD API KEY */}
      <div className="border border-green-700 rounded-lg p-5 mb-8">
        <h3 className="text-lg font-medium mb-3">Add API Key</h3>

        <input
          type="password"
          value={newApiKey}
          onChange={(e) => setNewApiKey(e.target.value)}
          className="w-full bg-zinc-900 border border-green-700 p-3 rounded"
          placeholder="Enter API Key"
        />

        {/* Save + Add New → RIGHT SIDE */}
        <div className="flex justify-end mt-3">
          <button
            onClick={saveAndAddNew}
            className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded text-white text-sm font-semibold"
          >
            Save + Add New
          </button>
        </div>
      </div>

      {/* API KEY HISTORY */}
      <div className="border border-green-700 rounded-lg p-5 mb-14">
        <h3 className="text-lg font-medium mb-3">API Key History</h3>

        {history.length === 0 && (
          <p className="text-gray-400 text-sm">No API keys added yet.</p>
        )}

        <div className="space-y-3 mt-2">
          {history.map((entry) => (
            <div
              key={entry.timestamp}
              className="flex justify-between items-center bg-zinc-800 p-3 rounded"
            >
              <div>
                <p className="truncate text-white">{entry.key}</p>
                <p className="text-xs text-gray-400">Model: {entry.model}</p>
              </div>

              <button
                onClick={() => deleteEntry(entry.timestamp)}
                className="text-red-400 hover:text-red-300"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* -------------------------------------------------- */}
      {/* SAVE PROFILE & LOGOUT → CENTERED, SAME LINE */}
      {/* -------------------------------------------------- */}
      <div className="flex justify-center gap-10 items-center">

        {/* SAVE PROFILE BUTTON */}
        <button
          onClick={saveSettings}
          className="px-8 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg flex items-center gap-2 text-base font-semibold"
        >
          <Save size={18} /> Save Profile
        </button>

        {/* LOGOUT BUTTON */}
        <button
          onClick={confirmLogout}
          className="px-8 py-2 bg-red-600 hover:bg-red-700 rounded-lg flex items-center gap-2 text-base font-semibold"
        >
          <LogOut size={18} /> Logout
        </button>

      </div>

      {/* SAVE POPUP */}
      {showSavePopup && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-green-700 text-white px-6 py-3 rounded-lg shadow-lg">
          Profile saved successfully!
        </div>
      )}

      {/* LOGOUT CONFIRM POPUP */}
      {showLogoutPopup && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center">
          <div className="bg-zinc-900 border border-green-700 p-6 rounded-lg w-80 shadow-lg">
            <h2 className="text-xl font-semibold mb-4">Confirm Logout</h2>
            <p className="text-gray-300 text-sm mb-6">
              Are you sure you want to logout?
            </p>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setShowLogoutPopup(false)}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded text-sm"
              >
                Cancel
              </button>

              <button
                onClick={finalLogout}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded text-sm"
              >
                Yes, Logout
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
