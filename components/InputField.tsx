
import React from 'react';

interface InputFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder: string;
}

export const InputField: React.FC<InputFieldProps> = ({ id, label, value, onChange, placeholder }) => {
  return (
    <div className="flex flex-col space-y-2">
      <label htmlFor={id} className="text-sm font-semibold text-purple-300 tracking-wider uppercase">
        {label}
      </label>
      <input
        id={id}
        type="number"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        min="0"
        className="bg-gray-900/50 border-2 border-purple-500/50 rounded-lg p-3 text-white text-center text-lg focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all duration-300 placeholder-gray-500 appearance-none m-0 [-moz-appearance:textfield]"
      />
    </div>
  );
};
