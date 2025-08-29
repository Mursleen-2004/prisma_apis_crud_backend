import express from "express";
import {
  createUser,
  getAllUsers,
  getUserById,
  deleteUser,
  updateUser,
} from "../controller/userController.js";

const router = express.Router();

router.post("/create-user", createUser);
router.get("/all-users", getAllUsers);
router.get("/user/:id", getUserById);
router.put("/update-user/:id", updateUser);
router.delete("/delete-user/:id", deleteUser);

export default router;
