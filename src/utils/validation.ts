import { FormData, ValidationErrors } from "../types/form.types";

export const validateField = (
  name: string,
  value: string | boolean,
  formData: FormData,
): string => {
  switch (name) {
    case "firstName":
      if (!value || (typeof value === "string" && value.trim() === "")) {
        return "First name is required";
      }
      if (typeof value === "string" && value.trim().length < 2) {
        return "First name must be at least 2 characters";
      }
      if (typeof value === "string" && value.trim().length > 50) {
        return "First name must not exceed 50 characters";
      }
      break;

    case "lastName":
      if (!value || (typeof value === "string" && value.trim() === "")) {
        return "Last name is required";
      }
      if (typeof value === "string" && value.trim().length < 2) {
        return "Last name must be at least 2 characters";
      }
      if (typeof value === "string" && value.trim().length > 50) {
        return "Last name must not exceed 50 characters";
      }
      break;

    case "email":
      if (!value || (typeof value === "string" && value.trim() === "")) {
        return "Email is required";
      }
      if (typeof value === "string") {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(value)) {
          return "Please enter a valid email address";
        }
      }
      break;

    case "isEmployed":
      if (!value || (typeof value === "string" && value.trim() === "")) {
        return "Please select your employment status";
      }
      break;

    case "companyName":
      if (formData.isEmployed === "Yes") {
        if (!value || (typeof value === "string" && value.trim() === "")) {
          return "Company name is required";
        }
        if (typeof value === "string" && value.trim().length < 2) {
          return "Company name must be at least 2 characters";
        }
        if (typeof value === "string" && value.trim().length > 100) {
          return "Company name must not exceed 100 characters";
        }
      }
      break;

    case "jobTitle":
      if (formData.isEmployed === "Yes") {
        if (!value || (typeof value === "string" && value.trim() === "")) {
          return "Job title is required";
        }
        if (typeof value === "string" && value.trim().length < 2) {
          return "Job title must be at least 2 characters";
        }
        if (typeof value === "string" && value.trim().length > 100) {
          return "Job title must not exceed 100 characters";
        }
      }
      break;

    case "preferredContactMethod":
      if (!value || (typeof value === "string" && value.trim() === "")) {
        return "Please select a preferred contact method";
      }
      break;

    default:
      break;
  }

  return "";
};

export const validateStep = (
  step: number,
  formData: FormData,
): ValidationErrors => {
  const errors: ValidationErrors = {};

  if (step === 1) {
    const firstNameError = validateField(
      "firstName",
      formData.firstName,
      formData,
    );
    if (firstNameError) errors.firstName = firstNameError;

    const lastNameError = validateField(
      "lastName",
      formData.lastName,
      formData,
    );
    if (lastNameError) errors.lastName = lastNameError;

    const emailError = validateField("email", formData.email, formData);
    if (emailError) errors.email = emailError;
  }

  if (step === 2) {
    const isEmployedError = validateField(
      "isEmployed",
      formData.isEmployed,
      formData,
    );
    if (isEmployedError) errors.isEmployed = isEmployedError;

    if (formData.isEmployed === "Yes") {
      const companyNameError = validateField(
        "companyName",
        formData.companyName,
        formData,
      );
      if (companyNameError) errors.companyName = companyNameError;

      const jobTitleError = validateField(
        "jobTitle",
        formData.jobTitle,
        formData,
      );
      if (jobTitleError) errors.jobTitle = jobTitleError;
    }
  }

  if (step === 3) {
    const contactMethodError = validateField(
      "preferredContactMethod",
      formData.preferredContactMethod,
      formData,
    );
    if (contactMethodError) errors.preferredContactMethod = contactMethodError;
  }

  return errors;
};
