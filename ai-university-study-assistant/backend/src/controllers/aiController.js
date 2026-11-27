const StudyMaterial = require("../models/StudyMaterial");
const { generateQuestions } = require("../services/aiService");

const generateStudyQuestions = async (req, res) => {
    try {
        const { studyMaterialId, numberOfQuestions } = req.body;

        if (!studyMaterialId) {
            return res.status(400).json({
                message: "studyMaterialId is required"
            });
        }

        console.log("Received studyMaterialId:", studyMaterialId);
        const material = await StudyMaterial.findById(studyMaterialId);

        if (!material) {
            return res.status(404).json({
                message: "Study material not found"
            });
        }

        const questions = await generateQuestions(
            material.topic,
            material.content,
            numberOfQuestions || 5
        );

        res.status(200).json({
            message: "Questions generated successfully",
            questions
        });

    } catch (error) {
        console.error(
            "Generate study questions error:",
            error.message
        );

        res.status(500).json({
            message: "AI question generation failed"
        });
    }
};

module.exports = {
    generateStudyQuestions
};