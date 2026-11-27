const express = require("express");

const {
    createSubject,
    getSubjects
} = require("../controllers/subjectController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    createSubject
);

router.get(
    "/",
    authMiddleware,
    getSubjects
);

module.exports = router;