const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(                           //schema btata h ki database me user document kesa dikhega
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,                                         //extra space hta dega
    },

    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowerCase: true,
      trim: true,
    },

    password: {
      type: String,
      required: [true, "passward is required"],
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },

    age: {
      type: String,
      required: [true, "Age is required"],
    },

    degree: {
      type: String,
      required: [true, "Degree is required"],
    },

    state: {
      type: String,
      required: [true, "State is required"],
    },

    country: {
      type: String,
      required: [true, "Country is required"],
    },
  },

  {
    timestamps: true,
  },
);

module.exports = mongoose.model("User", userSchema);
