import React, { useState, useEffect } from "react";
import { useFormContext } from "../state/FormContext";
import InputField from "../components/InputField";
import RadioButton from "../components/RadioButton";
import { validateField } from "../utils/validation";

const Step2: React.FC = () => {
  const { formData, updateFormData, errors, setErrors } = useFormContext();
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    if (formData.isEmployed !== "Yes") {
      updateFormData("companyName", "");
      updateFormData("jobTitle", "");
      const newErrors = { ...errors };
      delete newErrors.companyName;
      delete newErrors.jobTitle;
      setErrors(newErrors);
    }
  }, [formData.isEmployed]);

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
    const error = validateField(
      field,
      formData[field as keyof typeof formData],
      formData,
    );
    setErrors({ ...errors, [field]: error });
  };

  const handleChange = (field: string, value: string) => {
    updateFormData(field, value);
    if (touched[field]) {
      const error = validateField(field, value, formData);
      setErrors({ ...errors, [field]: error });
    }
  };

  const handleRadioChange = (value: string) => {
    updateFormData("isEmployed", value);
    setTouched({ ...touched, isEmployed: true });
    const error = validateField("isEmployed", value, formData);
    setErrors({ ...errors, isEmployed: error });
  };

  const employmentOptions = [
    { label: "Yes, I am currently employed", value: "Yes" },
    { label: "No, I am not currently employed", value: "No" },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-3xl font-bold text-gray-900">Employment Status</h2>
        <p className="mt-2 text-gray-600">
          Tell us about your current employment situation
        </p>
      </div>

      <RadioButton
        label="Are you currently employed?"
        name="isEmployed"
        options={employmentOptions}
        value={formData.isEmployed}
        onChange={handleRadioChange}
        error={errors.isEmployed}
        touched={touched.isEmployed}
        required
      />

      {formData.isEmployed === "Yes" && (
        <div className="space-y-6 animate-fadeIn">
          <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-blue-500"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-blue-700 font-medium">
                  Please provide your employment details
                </p>
              </div>
            </div>
          </div>

          <InputField
            label="Company Name"
            name="companyName"
            type="text"
            value={formData.companyName}
            onChange={(e) => handleChange("companyName", e.target.value)}
            onBlur={() => handleBlur("companyName")}
            error={errors.companyName}
            touched={touched.companyName}
            required
            placeholder="Enter your company name"
          />

          <InputField
            label="Job Title"
            name="jobTitle"
            type="text"
            value={formData.jobTitle}
            onChange={(e) => handleChange("jobTitle", e.target.value)}
            onBlur={() => handleBlur("jobTitle")}
            error={errors.jobTitle}
            touched={touched.jobTitle}
            required
            placeholder="Enter your job title"
          />
        </div>
      )}
    </div>
  );
};

export default Step2;
