import React from "react";
import { FileCode, Settings, CheckCircle2, ChevronRight } from "lucide-react";

const StepIndicator = ({ currentStep }) => {
  const steps = [
    { id: "prompt", label: "Prompt", icon: <FileCode className="w-5 h-5" /> },
    { id: "config", label: "Configuration", icon: <Settings className="w-5 h-5" /> },
    { id: "preview", label: "Preview", icon: <CheckCircle2 className="w-5 h-5" /> },
  ];

  const currentIndex = steps.findIndex((s) => s.id === currentStep);

  return (
    <div className="flex items-center justify-center gap-4">

      {steps.map((step, index) => (
        <React.Fragment key={step.id}>

          {/* Step Box */}
          <div
            className={`
              flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-medium border transition-all
              ${
                index === currentIndex
                  ? "bg-green-600 border-green-400 text-white shadow-md shadow-green-600/40"
                  : index < currentIndex
                  ? "bg-green-800 border-green-700 text-white"
                  : "bg-black border-gray-700 text-gray-400"
              }
            `}
          >
            <span className={index <= currentIndex ? "text-white" : "text-gray-400"}>
              {step.icon}
            </span>
            {step.label}
          </div>

          {/* Arrow Separator */}
          {index < steps.length - 1 && (
            <ChevronRight className="w-5 h-5 text-gray-600" />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default StepIndicator;
