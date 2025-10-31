import express from "express";
import authMiddleware from "../middlewares/authMiddleware.js";
import { getMatches, likeUser } from "../controllers/swipeController.js";

const router = express.Router();
router.post("/", authMiddleware, likeUser)
router.get("/", authMiddleware, getMatches)

export default router;