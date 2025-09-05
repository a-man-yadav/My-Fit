import React from "react";

const Step2Goals = ({ formData, setFormData, nextStep, prevStep }) => {
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-lg">
        <h2 className="text-xl font-bold text-center mb-4">
          Step 2: Fitness Goals and Commitments
        </h2>

        {/* Progress bar */}
        <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
          <div className="bg-red-500 h-2 rounded-full w-2/3"></div>
        </div>

        {/* Fitness Goal */}
        <div className="mb-4">
          <label className="block mb-2 text-sm">Fitness Goal</label>
          <select
            name="goals"
            value={formData.goals}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
          >
            <option value="">Select your goal</option>
            <option value="lose_weight">Lose Weight</option>
            <option value="build_muscle">Build Muscle</option>
            <option value="stay_fit">Stay Fit</option>
            <option value="increase_stamina">Increase Stamina</option>
          </select>
        </div>

        {/* Target Weight */}
        <div className="mb-4">
          <label className="block mb-2 text-sm">Target Weight (kg)</label>
          <input
            type="number"
            name="targetWeightKg"
            value={formData.targetWeightKg}
            onChange={handleChange}
            placeholder="e.g. 70"
            className="w-full px-3 py-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
          />
        </div>

        {/* Workouts Per Week */}
        <div className="mb-4">
          <label className="block mb-2 text-sm">Workouts Per Week</label>
          <select
            name="workoutsPerWeek"
            value={formData.workoutsPerWeek}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
          >
            <option value="">Select frequency</option>
            <option value="1_day">1 Day</option>
            <option value="2_days">2 Days</option>
            <option value="3_days">3 Days</option>
            <option value="4_days">4 Days</option>
            <option value="5_days">5 Days</option>
            <option value="6_days">6 Days</option>
            <option value="7_days">7 Days</option>
          </select>
        </div>

        {/* Session Duration */}
        <div className="mb-4">
          <label className="block mb-2 text-sm">Session Duration (minutes)</label>
          <input
            type="number"
            name="sessionDuration"
            value={formData.sessionDuration}
            onChange={handleChange}
            placeholder="e.g. 60"
            className="w-full px-3 py-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
          />
        </div>

        <div className="flex justify-between mt-6">
          <button
            onClick={prevStep}
            className="px-6 py-2 bg-gray-600 rounded-md hover:bg-gray-700 transition"
          >
            ← Back
          </button>
          <button
            onClick={nextStep}
            className="px-6 py-2 bg-gray-600 rounded-md hover:bg-gray-700 transition"
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Step2Goals;
