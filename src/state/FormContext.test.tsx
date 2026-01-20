import { render, screen, renderHook, act } from "@testing-library/react";
import { FormProvider, useFormContext } from "./FormContext";
import React from "react";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <FormProvider>{children}</FormProvider>
);

describe("FormContext", () => {
  it("should initialize with default values", () => {
    const { result } = renderHook(() => useFormContext(), { wrapper });

    expect(result.current.currentStep).toBe(1);
    expect(result.current.formData.firstName).toBe("");
    expect(result.current.formData.lastName).toBe("");
    expect(result.current.formData.email).toBe("");
    expect(result.current.formData.isEmployed).toBe("");
    expect(result.current.formData.newsletterSubscription).toBe(false);
    expect(result.current.isSubmitting).toBe(false);
  });

  it("should update form data", () => {
    const { result } = renderHook(() => useFormContext(), { wrapper });

    act(() => {
      result.current.updateFormData("firstName", "John");
    });

    expect(result.current.formData.firstName).toBe("John");
  });

  it("should update current step", () => {
    const { result } = renderHook(() => useFormContext(), { wrapper });

    act(() => {
      result.current.setCurrentStep(2);
    });

    expect(result.current.currentStep).toBe(2);
  });

  it("should set errors", () => {
    const { result } = renderHook(() => useFormContext(), { wrapper });

    act(() => {
      result.current.setErrors({ firstName: "First name is required" });
    });

    expect(result.current.errors.firstName).toBe("First name is required");
  });

  it("should set isSubmitting", () => {
    const { result } = renderHook(() => useFormContext(), { wrapper });

    act(() => {
      result.current.setIsSubmitting(true);
    });

    expect(result.current.isSubmitting).toBe(true);
  });

  it("should reset form", () => {
    const { result } = renderHook(() => useFormContext(), { wrapper });

    act(() => {
      result.current.updateFormData("firstName", "John");
      result.current.setCurrentStep(2);
      result.current.setErrors({ firstName: "Error" });
      result.current.setIsSubmitting(true);
    });

    act(() => {
      result.current.resetForm();
    });

    expect(result.current.currentStep).toBe(1);
    expect(result.current.formData.firstName).toBe("");
    expect(result.current.errors).toEqual({});
    expect(result.current.isSubmitting).toBe(false);
  });

  it("should update multiple fields independently", () => {
    const { result } = renderHook(() => useFormContext(), { wrapper });

    act(() => {
      result.current.updateFormData("firstName", "John");
      result.current.updateFormData("lastName", "Doe");
      result.current.updateFormData("email", "john@example.com");
    });

    expect(result.current.formData.firstName).toBe("John");
    expect(result.current.formData.lastName).toBe("Doe");
    expect(result.current.formData.email).toBe("john@example.com");
  });

  it("should handle boolean values", () => {
    const { result } = renderHook(() => useFormContext(), { wrapper });

    act(() => {
      result.current.updateFormData("newsletterSubscription", true);
    });

    expect(result.current.formData.newsletterSubscription).toBe(true);
  });
});
