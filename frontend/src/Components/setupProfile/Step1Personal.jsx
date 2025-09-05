import React from "react";

const Step1Personal = ({ formData, setFormData, nextStep }) => {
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
          Step 1 of 3: Personal Information
        </h2>

        {/* Progress bar */}
        <div className="w-full bg-gray-700 rounded-full h-2 mb-6">
          <div className="bg-red-500 h-2 rounded-full w-1/3"></div>
        </div>

        {/* Full Name */}
        <div className="mb-4">
          <label className="block mb-2 text-sm">Full Name</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
            placeholder="Enter your full name"
            className="w-full px-3 py-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
          />
        </div>

        {/* Age */}
        <div className="mb-4">
          <label className="block mb-2 text-sm">Age</label>
          <input
            type="number"
            name="age"
            value={formData.age}
            onChange={handleChange}
            placeholder="Enter your age"
            className="w-full px-3 py-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
          />
        </div>

        {/* Gender */}
        <div className="mb-4">
          <label className="block mb-2 text-sm">Gender</label>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
          >
            <option value="">Select</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Experience */}
        <div className="mb-4">
          <label className="block mb-2 text-sm">Experience Level</label>
          <select
            name="expLevel"
            value={formData.expLevel}
            onChange={handleChange}
            className="w-full px-3 py-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
          >
            <option value="">Select</option>
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>

        {/* Height & Weight */}
        <div className="mb-4 grid grid-cols-2 gap-4">
          <div>
            <label className="block mb-2 text-sm">Height (cm)</label>
            <input
              type="number"
              name="height"
              value={formData.height}
              onChange={handleChange}
              placeholder="cm"
              className="w-full px-3 py-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
            />
          </div>

          <div>
            <label className="block mb-2 text-sm">Weight (kg)</label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              onChange={handleChange}
              placeholder="kg"
              className="w-full px-3 py-2 bg-gray-700 rounded-md focus:ring-2 focus:ring-red-500 outline-none"
            />
          </div>
        </div>

        <button
          onClick={nextStep}
          className="mt-6 w-full py-3 bg-red-500 rounded-md font-semibold hover:bg-red-600 transition"
        >
          Next →
        </button>
      </div>
    </div>
  );
};

export default Step1Personal;
