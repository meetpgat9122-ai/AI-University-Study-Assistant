const mongoose = require("mongoose");

const studyMaterialSchema = new mongoose.Schema(
    {
        subject: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Subject",
            required: true
        },

        topic: {
            type: String,
            required: true,
            trim: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        content: {
            type: String,
            required: true
        },

        source: {
            type: String,
            default: "user"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "StudyMaterial",
    studyMaterialSchema
);