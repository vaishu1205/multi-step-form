import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { FormProvider } from "./state/FormContext";
import Navigation from "./components/Navigation";
import HomePage from "./routes/HomePage";
import FormPage from "./routes/FormPage";
import ConfirmationPage from "./routes/ConfirmationPage";
import NotFoundPage from "./routes/NotFoundPage";

const App: React.FC = () => {
  return (
    <Router>
      <FormProvider>
        <div className="min-h-screen bg-gray-50">
          <Navigation />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route
              path="/form"
              element={<Navigate to="/form/step1" replace />}
            />
            <Route path="/form/:step" element={<FormPage />} />
            <Route path="/confirmation" element={<ConfirmationPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </div>
      </FormProvider>
    </Router>
  );
};

export default App;
