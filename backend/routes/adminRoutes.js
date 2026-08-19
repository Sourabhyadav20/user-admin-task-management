const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");
const {
  getAllUsers,
  addUser,
  updateUser,
  deleteUser,
} = require("../controllers/adminController");

const router = express.Router();

router.get("/dashboard", authMiddleware, adminMiddleware, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome Admin",
    user: req.user,
  });
});

router.get("/users", authMiddleware, adminMiddleware, getAllUsers);

router.post("/users", authMiddleware, adminMiddleware, addUser);

router.put("/users/:id", authMiddleware, adminMiddleware, updateUser);

router.delete("/users/:id", authMiddleware, adminMiddleware, deleteUser);

module.exports = router;
