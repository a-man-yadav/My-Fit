const Profile = require("../models/Profile");

const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    console.log("User ID:", userId);
    console.log("Profile Data:", req.body);

    const updatedProfile = await Profile.findOneAndUpdate(
      { user: userId },
      { $set: req.body },
      { new: true, upsert: true, runValidators: true } // create if none, validate enums
    );

    if (updatedProfile.height && updatedProfile.weight) {
      const heightInMeters = updatedProfile.height / 100;
      updatedProfile.bmi = (
        updatedProfile.weight /
        (heightInMeters * heightInMeters)
      ).toFixed(2);
      await updatedProfile.save();
    }

    return res.status(200).json(updatedProfile);
  } catch (error) {
    console.error("Update Profile Error:", error.message);
    res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};


const getProfile = async (req, res) => {
  try {
    const userId = req.user.id;

    const profile = await Profile.findOne({ user: userId });

    if (!profile) {
      return res.status(404).json({ message: "Profile not found" });
    }

    return res.status(200).json(profile);
  } catch (error) {
    console.error("Get Profile Error:", error.message);
    res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

module.exports = {
  updateProfile,
  getProfile,
};
