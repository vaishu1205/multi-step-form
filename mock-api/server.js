const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

app.get("/api/check-email-availability", (req, res) => {
  const { email } = req.query;
  const unavailableEmails = ["test@example.com", "admin@example.com"];

  setTimeout(() => {
    const isAvailable = !unavailableEmails.includes(email.toLowerCase());
    res.json({ available: isAvailable });
  }, 1000);
});

app.post("/api/submit-form", (req, res) => {
  const formData = req.body;

  console.log("Received form data:", formData);

  setTimeout(() => {
    res.json({
      success: true,
      message: "Form submitted successfully!",
      data: formData,
    });
  }, 1500);
});

app.listen(PORT, () => {
  console.log(`Mock API server running on http://localhost:${PORT}`);
});
