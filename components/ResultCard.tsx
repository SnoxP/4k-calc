
import React from 'react';

interface ResultCardProps {
  icon: React.ReactNode;
  label: string;
  value: string;
  unit: string;
}

export const ResultCard: React.FC<ResultCardProps> = ({ icon, label, value, unit }) => {
  return (
    <div className="bg-black bg-opacity-40 border border-purple-500/30 rounded-lg p-6 flex flex-col items-center justify-center text-center transform hover:-translate-y-2 transition-transform duration-300">
      <div className="w-10 h-10 text-purple-400 mb-4">
        {icon}
      </div>
      <p className="text-gray-300 text-sm mb-2">{label}</p>
      <p className="text-4xl font-bold text-white">
        {value}
      </p>
      <p className="text-purple-400 font-semibold">{unit}</p>
    </div>
  );
};
