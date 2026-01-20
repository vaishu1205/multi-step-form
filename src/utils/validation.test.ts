import { validateField, validateStep } from "./validation";
import { FormData } from "../types/form.types";

const mockFormData: FormData = {
  firstName: "",
  lastName: "",
  email: "",
  isEmployed: "",
  companyName: "",
  jobTitle: "",
  newsletterSubscription: false,
  preferredContactMethod: "",
};

describe("validateField", () => {
  describe("firstName validation", () => {
    it("should return error if firstName is empty", () => {
      const error = validateField("firstName", "", mockFormData);
      expect(error).toBe("First name is required");
    });

    it("should return error if firstName is less than 2 characters", () => {
      const error = validateField("firstName", "A", mockFormData);
      expect(error).toBe("First name must be at least 2 characters");
    });

    it("should return error if firstName exceeds 50 characters", () => {
      const longName = "A".repeat(51);
      const error = validateField("firstName", longName, mockFormData);
      expect(error).toBe("First name must not exceed 50 characters");
    });

    it("should return empty string for valid firstName", () => {
      const error = validateField("firstName", "John", mockFormData);
      expect(error).toBe("");
    });
  });

  describe("lastName validation", () => {
    it("should return error if lastName is empty", () => {
      const error = validateField("lastName", "", mockFormData);
      expect(error).toBe("Last name is required");
    });

    it("should return error if lastName is less than 2 characters", () => {
      const error = validateField("lastName", "D", mockFormData);
      expect(error).toBe("Last name must be at least 2 characters");
    });

    it("should return error if lastName exceeds 50 characters", () => {
      const longName = "A".repeat(51);
      const error = validateField("lastName", longName, mockFormData);
      expect(error).toBe("Last name must not exceed 50 characters");
    });

    it("should return empty string for valid lastName", () => {
      const error = validateField("lastName", "Doe", mockFormData);
      expect(error).toBe("");
    });
  });

  describe("email validation", () => {
    it("should return error if email is empty", () => {
      const error = validateField("email", "", mockFormData);
      expect(error).toBe("Email is required");
    });

    it("should return error for invalid email format", () => {
      const error = validateField("email", "invalidemail", mockFormData);
      expect(error).toBe("Please enter a valid email address");
    });

    it("should return empty string for valid email", () => {
      const error = validateField("email", "test@example.com", mockFormData);
      expect(error).toBe("");
    });
  });

  describe("isEmployed validation", () => {
    it("should return error if isEmployed is empty", () => {
      const error = validateField("isEmployed", "", mockFormData);
      expect(error).toBe("Please select your employment status");
    });

    it("should return empty string for valid isEmployed", () => {
      const error = validateField("isEmployed", "Yes", mockFormData);
      expect(error).toBe("");
    });
  });

  describe("conditional field validation", () => {
    it("should return error for companyName if employed and empty", () => {
      const formData = { ...mockFormData, isEmployed: "Yes" };
      const error = validateField("companyName", "", formData);
      expect(error).toBe("Company name is required");
    });

    it("should return empty string for companyName if not employed", () => {
      const formData = { ...mockFormData, isEmployed: "No" };
      const error = validateField("companyName", "", formData);
      expect(error).toBe("");
    });

    it("should return error for jobTitle if employed and empty", () => {
      const formData = { ...mockFormData, isEmployed: "Yes" };
      const error = validateField("jobTitle", "", formData);
      expect(error).toBe("Job title is required");
    });
  });

  describe("preferredContactMethod validation", () => {
    it("should return error if preferredContactMethod is empty", () => {
      const error = validateField("preferredContactMethod", "", mockFormData);
      expect(error).toBe("Please select a preferred contact method");
    });

    it("should return empty string for valid preferredContactMethod", () => {
      const error = validateField(
        "preferredContactMethod",
        "Email",
        mockFormData,
      );
      expect(error).toBe("");
    });
  });
});

describe("validateStep", () => {
  it("should validate step 1 fields", () => {
    const errors = validateStep(1, mockFormData);
    expect(errors.firstName).toBe("First name is required");
    expect(errors.lastName).toBe("Last name is required");
    expect(errors.email).toBe("Email is required");
  });

  it("should return no errors for valid step 1", () => {
    const formData = {
      ...mockFormData,
      firstName: "John",
      lastName: "Doe",
      email: "john@example.com",
    };
    const errors = validateStep(1, formData);
    expect(Object.keys(errors).length).toBe(0);
  });

  it("should validate step 2 fields when employed", () => {
    const formData = { ...mockFormData, isEmployed: "Yes" };
    const errors = validateStep(2, formData);
    expect(errors.companyName).toBe("Company name is required");
    expect(errors.jobTitle).toBe("Job title is required");
  });

  it("should not validate employment fields when not employed", () => {
    const formData = { ...mockFormData, isEmployed: "No" };
    const errors = validateStep(2, formData);
    expect(errors.companyName).toBeUndefined();
    expect(errors.jobTitle).toBeUndefined();
  });

  it("should validate step 3 fields", () => {
    const errors = validateStep(3, mockFormData);
    expect(errors.preferredContactMethod).toBe(
      "Please select a preferred contact method",
    );
  });
});
