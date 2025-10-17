import express from "express";
import { getCustomers, addCustomer, updateCustomer, deleteCustomer } from "../controllers/customerController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getCustomers);
router.post("/", protect, addCustomer);
router.patch("/:id", protect, updateCustomer);
router.delete("/:id", protect, deleteCustomer);

export default router;
