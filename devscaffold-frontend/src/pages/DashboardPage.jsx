import React, { useState } from "react";
import StepIndicator from "../components/StepIndicator";
import PromptHandler from "../components/PromptHandler";
import ConfigurationHandler from "../components/ConfigurationHandler";
import PreviewAndDownload from "../components/PreviewAndDownload";
import { Code } from "lucide-react";

const DashboardPage = ({ user, onLogout, goToProfile }) => {
  const [step, setStep] = useState("prompt");
  const [showLogoutPopup, setShowLogoutPopup] = useState(false);

  // Shared config
  const [configData, setConfigData] = useState({
    projectName: "",
    description: "",
    tech: "",
    features: [],
    rawPrompt: "",
  });

  return (
    <div className="min-h-screen flex flex-col bg-black relative">

      {/* HEADER */}
      <header className="p-6 flex justify-between items-center border-b border-green-700 bg-black shadow-lg shadow-green-700/10">
        <div className="flex items-center gap-2">
          <Code className="w-8 h-8 text-green-400" />
          <h1 className="text-2xl font-bold text-white">DevScaffold</h1>
        </div>

        {/* USER */}
        <div className="flex items-center gap-6">

          {/* Avatar Click → Profile Page */}
          <div
            className="flex items-center gap-3 cursor-pointer"
            onClick={goToProfile}
          >
            <img
              src={user.avatar}
              className="w-10 h-10 rounded-full border border-green-700 shadow-md shadow-green-600/40"
              alt="profile"
            />

            <div className="text-right">
              <p className="text-white text-sm font-medium">{user.name}</p>
              <p className="text-gray-400 text-xs">@{user.username}</p>
            </div>
          </div>

          {/* LOGOUT BUTTON */}
          <button
            className="px-4 py-2 text-gray-300 hover:text-red-400 transition font-medium"
            onClick={() => setShowLogoutPopup(true)}
          >
            Logout
          </button>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6 flex flex-col items-center">
        <div className="w-full max-w-4xl">
          <StepIndicator currentStep={step} />

          <div className="mt-8">
            {step === "prompt" && (
              <PromptHandler
                onNext={() => setStep("config")}
                setConfigData={(cfg) =>
                  setConfigData({ ...configData, ...cfg })
                }
              />
            )}

            {step === "config" && (
              <ConfigurationHandler
                configData={configData}
                setConfigData={setConfigData}
                onBack={() => setStep("prompt")}
                onNext={() => setStep("preview")}
              />
            )}

            {step === "preview" && (
              <PreviewAndDownload
                configData={configData}
                onBack={() => setStep("config")}
              />
            )}
          </div>
        </div>
      </main>

      {/* LOGOUT CONFIRM POPUP */}
      {showLogoutPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center backdrop-blur-sm z-50">

          <div className="bg-zinc-900 p-6 rounded-xl border border-red-600 shadow-lg w-80 text-center">
            <h2 className="text-xl font-semibold text-white mb-4">
              Are you sure you want to Logout?
            </h2>

            <div className="flex justify-center gap-4 mt-4">

              {/* CANCEL */}
              <button
                onClick={() => setShowLogoutPopup(false)}
                className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white font-medium"
              >
                Cancel
              </button>

              {/* CONFIRM LOGOUT */}
              <button
                onClick={onLogout}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg text-white font-medium"
              >
                Yes, Logout
              </button>
            </div>
          </div>

        </div>
      )}

    </div>
  );
};

export default DashboardPage;
