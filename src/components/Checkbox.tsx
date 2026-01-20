import React from "react";

interface CheckboxProps {
  label: string;
  name: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  description?: string;
}

const Checkbox: React.FC<CheckboxProps> = ({
  label,
  name,
  checked,
  onChange,
  description,
}) => {
  return (
    <div className="mb-6">
      <label
        className="flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 hover:border-blue-400 hover:bg-blue-50"
        style={{
          borderColor: checked ? "#3B82F6" : "#E5E7EB",
          backgroundColor: checked ? "#EFF6FF" : "white",
        }}
      >
        <input
          type="checkbox"
          name={name}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 mt-0.5"
        />
        <div className="ml-3">
          <span className="text-gray-900 font-medium block">{label}</span>
          {description && (
            <span className="text-sm text-gray-600 mt-1 block">
              {description}
            </span>
          )}
        </div>
      </label>
    </div>
  );
};

export default Checkbox;
