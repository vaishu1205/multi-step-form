import React from "react";

interface RadioOption {
  label: string;
  value: string;
}

interface RadioButtonProps {
  label: string;
  name: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  touched?: boolean;
  required?: boolean;
}

const RadioButton: React.FC<RadioButtonProps> = ({
  label,
  name,
  options,
  value,
  onChange,
  error,
  touched,
  required,
}) => {
  const hasError = touched && error;

  return (
    <div className="mb-6">
      <fieldset>
        <legend className="block text-sm font-semibold text-gray-700 mb-3">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </legend>
        <div className="space-y-3">
          {options.map((option) => (
            <label
              key={option.value}
              className="flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 hover:border-blue-400 hover:bg-blue-50"
              style={{
                borderColor: value === option.value ? "#3B82F6" : "#E5E7EB",
                backgroundColor: value === option.value ? "#EFF6FF" : "white",
              }}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={(e) => onChange(e.target.value)}
                className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-2 focus:ring-blue-500"
                aria-describedby={hasError ? `${name}-error` : undefined}
              />
              <span className="ml-3 text-gray-900 font-medium">
                {option.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      {hasError && (
        <div
          id={`${name}-error`}
          role="alert"
          className="mt-2 flex items-start text-sm text-red-600"
        >
          <svg
            className="w-5 h-5 mr-1 flex-shrink-0 mt-0.5"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              fillRule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
              clipRule="evenodd"
            />
          </svg>
          <span>{error}</span>
        </div>
      )}
    </div>
  );
};

export default RadioButton;
