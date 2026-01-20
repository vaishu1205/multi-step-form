import React, { createContext, useContext, useState, ReactNode } from "react";
import { FormData, ValidationErrors, FormState } from "../types/form.types";

interface FormContextType extends FormState {
  updateFormData: (field: string, value: string | boolean) => void;
  setCurrentStep: (step: number) => void;
  setErrors: (errors: ValidationErrors) => void;
  setIsSubmitting: (isSubmitting: boolean) => void;
  resetForm: () => void;
}

const initialFormData: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  isEmployed: "",
  companyName: "",
  jobTitle: "",
  newsletterSubscription: false,
  preferredContactMethod: "",
};

const FormContext = createContext<FormContextType | undefined>(undefined);

export const FormProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const updateFormData = (field: string, value: string | boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const resetForm = () => {
    setFormData(initialFormData);
    setCurrentStep(1);
    setErrors({});
    setIsSubmitting(false);
  };

  const value: FormContextType = {
    currentStep,
    formData,
    errors,
    isSubmitting,
    updateFormData,
    setCurrentStep,
    setErrors,
    setIsSubmitting,
    resetForm,
  };

  return <FormContext.Provider value={value}>{children}</FormContext.Provider>;
};

export const useFormContext = (): FormContextType => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormContext must be used within a FormProvider");
  }
  return context;
};
