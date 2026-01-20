import React, { InputHTMLAttributes } from "react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  name: string;
  error?: string;
  touched?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({
  label,
  name,
  error,
  touched,
  ...props
}) => {
  const hasError = touched && error;

  return (
    <div className="mb-6">
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-gray-700 mb-2"
      >
        {label}
        {props.required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        id={name}
        name={name}
        aria-describedby={hasError ? `${name}-error` : undefined}
        aria-invalid={hasError ? "true" : "false"}
        className={`w-full px-4 py-3 rounded-lg border-2 transition-all duration-200 focus:outline-none focus:ring-2 ${
          hasError
            ? "border-red-400 focus:border-red-500 focus:ring-red-200 bg-red-50"
            : "border-gray-300 focus:border-blue-500 focus:ring-blue-200 bg-white"
        } text-gray-900 placeholder-gray-400`}
        {...props}
      />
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

export default InputField;
