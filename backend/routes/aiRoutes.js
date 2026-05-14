import express from "express";

import {
  analyzeResume,
  matchScore,
  generateQuestions,
  roadmap,
} from "../controllers/aiController.js";

const router = express.Router();

router.post("/analyze-resume", analyzeResume);
router.post("/match-score", matchScore);
router.post("/generate-questions", generateQuestions);
router.post("/roadmap", roadmap);

export default router;