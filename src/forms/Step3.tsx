import React, { useState } from "react";
import { useFormContext } from "../state/FormContext";
import Checkbox from "../components/Checkbox";
import SelectField from "../components/SelectField";
import { validateField } from "../utils/validation";

const Step3: React.FC = () => {
  const { formData, updateFormData, errors, setErrors } = useFormContext();
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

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

  const handleCheckboxChange = (checked: boolean) => {
    updateFormData("newsletterSubscription", checked);
  };

  const contactMethodOptions = [
    { label: "Email", value: "Email" },
    { label: "Phone", value: "Phone" },
    { label: "SMS", value: "SMS" },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-gray-200 pb-4">
        <h2 className="text-3xl font-bold text-gray-900">Preferences</h2>
        <p className="mt-2 text-gray-600">
          Let us know your communication preferences
        </p>
      </div>

      <SelectField
        label="Preferred Contact Method"
        name="preferredContactMethod"
        options={contactMethodOptions}
        value={formData.preferredContactMethod}
        onChange={(e) => handleChange("preferredContactMethod", e.target.value)}
        onBlur={() => handleBlur("preferredContactMethod")}
        error={errors.preferredContactMethod}
        touched={touched.preferredContactMethod}
        required
      />

      <Checkbox
        label="Subscribe to Newsletter"
        name="newsletterSubscription"
        checked={formData.newsletterSubscription}
        onChange={handleCheckboxChange}
        description="Receive updates, tips, and exclusive offers directly to your inbox"
      />

      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-6 mt-8">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg
              className="h-6 w-6 text-blue-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Almost Done!
            </h3>
            <p className="text-gray-700">
              Review your information and click Submit to complete your
              registration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step3;
