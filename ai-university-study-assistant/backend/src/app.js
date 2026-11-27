const express = require("express");
const cors = require("cors");

require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const subjectRoutes = require("./routes/subjectRoutes");
const studyMaterialRoutes = require("./routes/studyMaterialRoutes");
const aiRoutes = require("./routes/aiRoutes");
 
const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/ai", aiRoutes);
app.get("/", (req, res) => {
    res.json({
        message: "AI University Study Assistant API is running"
    });
});

app.use("/api/auth", authRoutes);
app.use("/api/subjects", subjectRoutes);
app.use("/api/study-materials", studyMaterialRoutes);
app.use("/api/ai", aiRoutes);

module.exports = app;