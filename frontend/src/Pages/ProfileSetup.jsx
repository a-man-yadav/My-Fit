import React, { useState } from "react";
import Step1Personal from "../Components/setupProfile/Step1Personal";
import Step2Goals from "../Components/setupProfile/Step2Goals";
import Step3Preferences from "../Components/setupProfile/Step3Preferences";
 
const ProfileSetup = () => {
  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState({
    fullName: "",
    age: "",
    gender: "",
    expLevel: "",
    height: "",
    weight: "",
    bmi: "",

    goals: "",
    targetWeightKg: "",
    workoutsPerWeek: "",
    sessionDuration: "",

    equipment: [],
    workoutPreferences: [],
    dietaryPreferences: "",
    activityLevel: "",
    medicalConditions: [],
    allergies: [],
  });

  const nextStep = () => setCurrentStep((prev) => prev + 1);
  const prevStep = () => setCurrentStep((prev) => prev - 1);

  return (
    <div>
      {currentStep === 1 && (
        <Step1Personal
          formData={formData}
          setFormData={setFormData}
          nextStep={nextStep}
        />
      )}

      {currentStep === 2 && (
        <Step2Goals
          formData={formData}
          setFormData={setFormData}
          nextStep={nextStep}
          prevStep={prevStep}
        />
      )}

      {currentStep === 3 && (
        <Step3Preferences
          formData={formData}
          setFormData={setFormData}
          prevStep={prevStep}
        />
      )}
    </div>
  );
};

export default ProfileSetup;
