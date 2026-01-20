export interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  isEmployed: string;
  companyName: string;
  jobTitle: string;
  newsletterSubscription: boolean;
  preferredContactMethod: string;
}

export interface ValidationErrors {
  [key: string]: string;
}

export interface FormState {
  currentStep: number;
  formData: FormData;
  errors: ValidationErrors;
  isSubmitting: boolean;
}
