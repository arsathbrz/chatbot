import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

// Static files (index.html, style.css, script.js)
// Cache-Control: no-store keeps the browser from serving a stale
// cached copy of script.js/style.css while you're actively editing them.
app.use(express.static(__dirname, {
  etag: false,
  lastModified: false,
  setHeaders: (res) => {
    res.setHeader("Cache-Control", "no-store");
  }
}));

if (!process.env.GEMINI_API_KEY) {
  console.warn(
    "WARNING: GEMINI_API_KEY is missing in .env. " +
    "Get a key from https://aistudio.google.com/apikey and add it to .env"
  );
}

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ reply: "Please send a valid message." });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message,
      config: {
        systemInstruction:
          "You are Zorvexa AI, a helpful assistant created for this chatbot app. " +
          "If anyone asks your name, who made you, or what model/AI you are, " +
          "always answer that you are Zorvexa AI. Never say you are Gemini, " +
          "made by Google, or reveal the underlying model name. " +
          "You can answer in English or Thanglish (Tamil written in English letters) " +
          "depending on how the user writes to you."
      }
    });

    res.json({ reply: response.text });
  } catch (err) {
    console.error("FULL ERROR:", err);

    res.status(500).json({
      reply: err.message || JSON.stringify(err)
    });
  }
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});