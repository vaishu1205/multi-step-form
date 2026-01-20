import React, { useState, useEffect } from "react";
import { useFormContext } from "../state/FormContext";
import InputField from "../components/InputField";
import { validateField } from "../utils/validation";
import { checkEmailAvailability } from "../services/api";

const Step1: React.FC = () => {
  const { formData, updateFormData, errors, setErrors } = useFormContext();
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});
  const [emailChecking, setEmailChecking] = useState(false);
  const [emailAvailable, setEmailAvailable] = useState<boolean | null>(null);

  useEffect(() => {
    if (formData.isEmployed !== "Yes") {
      updateFormData("companyName", "");
      updateFormData("jobTitle", "");
    }
  }, [formData.isEmployed, updateFormData]);

  const handleBlur = async (field: string) => {
    setTouched({ ...touched, [field]: true });
    const error = validateField(
      field,
      formData[field as keyof typeof formData],
      formData,
    );
    setErrors({ ...errors, [field]: error });

    if (field === "email" && !error && formData.email) {
      setEmailChecking(true);
      setEmailAvailable(null);
      try {
        const isAvailable = await checkEmailAvailability(formData.email);
        setEmailAvailable(isAvailable);
        if (!isAvailable) {
          setErrors({ ...errors, email: "This email is already registered" });
        } else {
          const newErrors = { ...errors };
          delete newErrors.email;
          setErrors(newErrors);
        }
      } catch (err) {
        console.error("Error checking email availability:", err);
      } finally {
        setEmailChecking(false);
      }
    }
  };

  const handleChange = (field: string, value: string) => {
    updateFormData(field, value);
    if (touched[field]) {
      const error = validateField(field, value, formData);
      setErrors({ ...errors, [field]: error });
    }
    if (field === "email") {
      setEmailAvailable(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-3xl font-bold text-gray-900">
          Personal Information
        </h2>
        <p className="mt-2 text-gray-600">
          Please provide your basic information
        </p>
      </div>

      <InputField
        label="First Name"
        name="firstName"
        type="text"
        value={formData.firstName}
        onChange={(e) => handleChange("firstName", e.target.value)}
        onBlur={() => handleBlur("firstName")}
        error={errors.firstName}
        touched={touched.firstName}
        required
        placeholder="Enter your first name"
      />

      <InputField
        label="Last Name"
        name="lastName"
        type="text"
        value={formData.lastName}
        onChange={(e) => handleChange("lastName", e.target.value)}
        onBlur={() => handleBlur("lastName")}
        error={errors.lastName}
        touched={touched.lastName}
        required
        placeholder="Enter your last name"
      />

      <div className="relative">
        <InputField
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          onChange={(e) => handleChange("email", e.target.value)}
          onBlur={() => handleBlur("email")}
          error={errors.email}
          touched={touched.email}
          required
          placeholder="Enter your email address"
        />
        {emailChecking && (
          <div className="absolute right-3 top-11 flex items-center">
            <svg
              className="animate-spin h-5 w-5 text-blue-600"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
          </div>
        )}
        {emailAvailable === true && !errors.email && formData.email && (
          <div className="mt-2 flex items-center text-sm text-green-600">
            <svg
              className="w-5 h-5 mr-1"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            <span>Email is available</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Step1;
