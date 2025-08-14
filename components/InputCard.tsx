
import React from 'react';

interface InputCardProps {
  label: string;
  color: string;
  children: React.ReactNode;
}

const InputCard: React.FC<InputCardProps> = ({ label, color, children }) => {
  return (
    <div className={`p-4 rounded-xl shadow-md transition-all duration-300 hover:shadow-lg hover:scale-105 ${color}`}>
      <label htmlFor={label} className="block text-sm font-bold text-gray-700 mb-2">
        {label}
      </label>
      {children}
    </div>
  );
};

export default InputCard;
