const { body, validationResult } = require("express-validator");

const registerValidation = [
  body("name").trim().notEmpty().withMessage("Name is required"),

  body("email").trim().notEmpty().withMessage("Email is required"),

  body("password").notEmpty().withMessage("Password is required"),

  body("age").notEmpty().withMessage("Age is required"),

  body("degree").trim().notEmpty().withMessage("Degree is required"),

  body("state").trim().notEmpty().withMessage("State is required"),

  body("country").trim().notEmpty().withMessage("Country is required"),
];

const validate = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: errors.array(),
    });
  }

  next();
};

module.exports = {
  registerValidation,
  validate,
};
