const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  user: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true, 
    unique: true 
  },

  // Step 1 → Personal + Body Metrics
  fullName: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, enum: ["male", "female", "other"] },
  heightCm: { type: Number, required: true },
  weightKg: { type: Number, required: true },
  experienceLevel: { type: String, enum: ["beginner", "intermediate", "advanced"] },
  bmi: { type: Number }, // can calculate frontend or backend

  // Step 2 → Goals & Commitment
  fitnessGoal: { 
    type: String, 
    enum: ["lose_weight", "build_muscle", "stay_fit", "increase_stamina", "other"] 
  },
  targetWeightKg: { type: Number },
  workoutDaysPerWeek: { type: Number },
  sessionDurationMinutes: { type: Number },

  // Step 3 → Preferences & Resources
  equipment: [{ type: String }], // multi-choice (array)
  workoutPreferences: [{ type: String }], // multi-choice (array)
  dietaryPreferences: { 
    type: String, 
    enum: ["vegetarian", "vegan", "keto", "intermittent_fasting", "none", "other"] 
  },
  activityLevel: { 
    type: String, 
    enum: ["sedentary", "light", "moderate", "active", "very_active"] 
  },

  // Optional Health Info
  medicalConditions: [{ type: String }], 
  allergies: [{ type: String }],

}, { timestamps: true });

module.exports = mongoose.model("Profile", profileSchema);
