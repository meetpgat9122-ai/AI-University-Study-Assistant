const express = require("express");

const {
    createStudyMaterial,
    getStudyMaterials
} = require("../controllers/studyMaterialController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
    "/",
    authMiddleware,
    createStudyMaterial
);

router.get(
    "/",
    authMiddleware,
    getStudyMaterials
);

module.exports = router;