import React from "react";

const FeatureCard = ({ icon, title, description }) => {
  return (
    <div className="p-6 bg-black bg-opacity-70 rounded-xl border border-green-600 shadow-md shadow-green-600/20 hover:shadow-green-500/40 transition-all">
      
      <div className="text-green-400 mb-4">{icon}</div>
      
      <h3 className="text-lg font-semibold text-white mb-2">
        {title}
      </h3>
      
      <p className="text-gray-300 text-sm">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;
