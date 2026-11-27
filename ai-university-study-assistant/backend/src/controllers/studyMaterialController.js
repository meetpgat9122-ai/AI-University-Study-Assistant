const StudyMaterial = require("../models/StudyMaterial");
const Subject = require("../models/Subject");

const createStudyMaterial = async (req, res) => {
    try {
        const {
            subject,
            topic,
            title,
            content,
            source
        } = req.body;

        // Check required fields
        if (!subject || !topic || !title || !content) {
            return res.status(400).json({
                message: "Subject, topic, title and content are required"
            });
        }

        // Check whether subject exists
        const existingSubject = await Subject.findById(subject);

        if (!existingSubject) {
            return res.status(404).json({
                message: "Subject not found"
            });
        }

        // Create study material
        const material = await StudyMaterial.create({
            subject,
            topic,
            title,
            content,
            source
        });

        res.status(201).json({
            message: "Study material created successfully",
            material
        });

    } catch (error) {
        console.error(
            "Create study material error:",
            error.message
        );

        res.status(500).json({
            message: "Server error"
        });
    }
};


const getStudyMaterials = async (req, res) => {
    try {
        const { subject } = req.query;

        let filter = {};

        if (subject) {
            filter.subject = subject;
        }

        const materials = await StudyMaterial
            .find(filter)
            .populate("subject", "name");

        res.status(200).json({
            materials
        });

    } catch (error) {
        console.error(
            "Get study materials error:",
            error.message
        );

        res.status(500).json({
            message: "Server error"
        });
    }
};


module.exports = {
    createStudyMaterial,
    getStudyMaterials
};