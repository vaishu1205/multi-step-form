import React, { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useFormContext } from "../state/FormContext";
import MultiStepForm from "../forms/MultiStepForm";

const FormPage: React.FC = () => {
  const { step } = useParams<{ step: string }>();
  const { setCurrentStep } = useFormContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (!step) {
      navigate("/form/step1", { replace: true });
    } else {
      const stepNumber = parseInt(step.replace("step", ""), 10);
      if (stepNumber >= 1 && stepNumber <= 3) {
        setCurrentStep(stepNumber);
      } else {
        navigate("/form/step1", { replace: true });
      }
    }
  }, [step, setCurrentStep, navigate]);

  return <MultiStepForm />;
};

export default FormPage;
