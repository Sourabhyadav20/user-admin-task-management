const express = require("express");
const { register, login } = require("../controllers/authController");

const { registerValidation, validate } = require("../validators/authValidator");

const router = express.Router();

router.post("/register", registerValidation, validate, register);

router.post("/login", login);

module.exports = router;