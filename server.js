import express from "express";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv";
import fs from "fs";
import pdfParse from "pdf-parse";   // ✅ PDF parsing
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const upload = multer({ dest: "uploads/" });

let genAI;
if (process.env.GEMINI_API_KEY) {
  genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
} else {
  console.error("❌ GEMINI_API_KEY missing in .env");
}

app.get("/", (req, res) => {
  res.send("✅ Resume Analyzer backend is running");
});

app.post("/api/upload", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    // Read PDF
    const fileBuffer = fs.readFileSync(req.file.path);
    const pdfData = await pdfParse(fileBuffer);
    const resumeText = pdfData.text;

    if (!genAI) {
      return res.status(500).json({ error: "Gemini API not configured" });
    }

    // Use Gemini to analyze resume
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Analyze this resume and provide a short summary:\n\n${resumeText}`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();

    // Remove uploaded file after processing
    fs.unlinkSync(req.file.path);

    res.json({ analysis: responseText });
  } catch (err) {
    console.error("❌ Error:", err.message);
    res.status(500).json({ error: "Failed to analyze resume" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
