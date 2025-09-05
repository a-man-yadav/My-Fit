import React from "react";
import { useNavigate } from "react-router-dom";

const Step3Preferences = ({ formData, setFormData, prevStep }) => {
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleMultiSelect = (e) => {
    const { name, value, checked } = e.target;
    if (checked) {
      setFormData({
        ...formData,
        [name]: [...formData[name], value],
      });
    } else {
      setFormData({
        ...formData,
        [name]: formData[name].filter((item) => item !== value),
      });
    }
  };

  const handleSubmit = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("http://localhost:5000/profile/update", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      console.log("Profile saved:", data);

      navigate("/");
    } catch (error) {
      console.error("Error saving profile:", error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-lg">
        <h2 className="text-xl font-bold text-center mb-4">
          Step 3 of 3: Preferences & Health
        </h2>

        {/* Progress bar */}
        <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
          <div className="bg-red-500 h-2 rounded-full w-full"></div>
        </div>

        {/* Equipment */}
        <div className="mb-4">
          <label className="block mb-2 text-sm">Available Equipment</label>
          <div className="flex flex-wrap gap-2">
            {["dumbbells", "treadmill", "yoga mat", "resistance bands"].map(
              (item) => (
                <label key={item} className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="equipment"
                    value={item}
                    checked={formData.equipment.includes(item)}
                    onChange={handleMultiSelect}
                  />
                  <span>{item}</span>
                </label>
              )
            )}
          </div>
        </div>

        {/* Workout Preferences */}
        <div className="mb-4">
          <label className="block mb-2 text-sm">Workout Preferences</label>
          <div className="flex flex-wrap gap-2">
            {["cardio", "yoga", "weightlifting", "crossfit"].map((item) => (
              <label key={item} className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  name="workoutPreferences"
                  value={item}
                  checked={formData.workoutPreferences.includes(item)}
                  onChange={handleMultiSelect}
                />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Dietary Preferences */}
        <div className="mb-4">
          <label className="block mb-2 text-sm">Dietary Preferences</label>
          <select
            name="dietaryPreferences"
            value={formData.dietaryPreferences}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
          >
            <option value="">Select</option>
            <option value="vegetarian">Vegetarian</option>
            <option value="vegan">Vegan</option>
            <option value="keto">Keto</option>
            <option value="paleo">Paleo</option>
          </select>
        </div>

        {/* Activity Level */}
        <div className="mb-4">
          <label className="block mb-2 text-sm">Activity Level</label>
          <select
            name="activityLevel"
            value={formData.activityLevel}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
          >
            <option value="">Select</option>
            <option value="sedentary">Sedentary</option>
            <option value="light">Light</option>
            <option value="moderate">Moderate</option>
            <option value="active">Active</option>
          </select>
        </div>

        {/* Medical Conditions */}
        <div className="mb-4">
          <label className="block mb-2 text-sm">Medical Conditions</label>
          <input
            type="text"
            name="medicalConditions"
            value={formData.medicalConditions.join(",")}
            onChange={(e) =>
              setFormData({
                ...formData,
                medicalConditions: e.target.value.split(","),
              })
            }
            placeholder="e.g. diabetes, asthma"
            className="w-full px-3 py-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
          />
        </div>

        {/* Allergies */}
        <div className="mb-4">
          <label className="block mb-2 text-sm">Allergies</label>
          <input
            type="text"
            name="allergies"
            value={formData.allergies.join(",")}
            onChange={(e) =>
              setFormData({
                ...formData,
                allergies: e.target.value.split(","),
              })
            }
            placeholder="e.g. gluten, peanuts"
            className="w-full px-3 py-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
          />
        </div>

        {/* Buttons */}
        <div className="flex justify-between mt-6">
          <button
            onClick={prevStep}
            className="px-6 py-2 bg-gray-600 rounded-md hover:bg-gray-700 transition"
          >
            ← Back
          </button>
          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-red-500 rounded-md font-semibold hover:bg-red-600 transition"
          >
            Finish ✅
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step3Preferences;
