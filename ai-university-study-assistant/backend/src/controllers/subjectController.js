const Subject = require("../models/Subject");

const createSubject = async (req, res) => {
    try {
        const { name, description, topics } = req.body;

        if (!name) {
            return res.status(400).json({
                message: "Subject name is required"
            });
        }

        const existingSubject = await Subject.findOne({ name });

        if (existingSubject) {
            return res.status(409).json({
                message: "Subject already exists"
            });
        }

        const subject = await Subject.create({
            name,
            description,
            topics
        });

        res.status(201).json({
            message: "Subject created successfully",
            subject
        });

    } catch (error) {
        console.error("Create subject error:", error.message);

        res.status(500).json({
            message: "Server error"
        });
    }
};


const getSubjects = async (req, res) => {
    try {
        const subjects = await Subject.find();

        res.status(200).json({
            subjects
        });

    } catch (error) {
        console.error("Get subjects error:", error.message);

        res.status(500).json({
            message: "Server error"
        });
    }
};


module.exports = {
    createSubject,
    getSubjects
};