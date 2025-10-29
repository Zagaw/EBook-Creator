import { Router } from "express";
import { protect } from "../middlewares/authMiddleware.js";
import { generateChapterContent, generateOutline } from "../controller/aiController.js";

const router = Router();

router.use(protect);

router.post("/generate-outline", generateOutline);
router.post("/generate-chapter-content", generateChapterContent);

export default router;