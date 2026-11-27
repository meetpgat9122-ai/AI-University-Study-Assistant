const express = require("express");

const {
    generateStudyQuestions
} = require("../controllers/aiController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
    "/generate-questions",
    authMiddleware,
    generateStudyQuestions
);

module.exports = router;