const asyncHandler = require("express-async-handler");
const User = require("../models/User");

const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select("-password");

  res.status(200).json({
    success: true,
    user,
  });
});

const updateProfile = asyncHandler(async (req, res) => {
  const { name, age, degree, state, country } = req.body;

  const user = await User.findById(req.user.id);

  user.name = name;
  user.age = age;
  user.degree = degree;
  user.state = state;
  user.country = country;

  await user.save();

  res.status(200).json({
    success: true,
    message: "Profile updated successfully",
    user,
  });
});

module.exports = {
  getProfile,
  updateProfile,
};
