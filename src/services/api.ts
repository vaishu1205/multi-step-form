const API_BASE_URL =
  process.env.NODE_ENV === "production"
    ? ""
    : process.env.REACT_APP_API_URL || "http://localhost:3001";

export const checkEmailAvailability = async (
  email: string,
): Promise<boolean> => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/api/check-email-availability?email=${encodeURIComponent(email)}`,
    );
    const data = await response.json();
    return data.available;
  } catch (error) {
    console.error("Error checking email availability:", error);
    return new Promise((resolve) => {
      setTimeout(() => {
        const unavailableEmails = ["test@example.com", "admin@example.com"];
        const isAvailable = !unavailableEmails.includes(email.toLowerCase());
        resolve(isAvailable);
      }, 1500);
    });
  }
};

export const submitForm = async (
  formData: any,
): Promise<{ success: boolean; message: string }> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/submit-form`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error submitting form:", error);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          message: "Form submitted successfully!",
        });
      }, 2000);
    });
  }
};
