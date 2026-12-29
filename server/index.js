import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    "https://portfolio-kq9hut.amplify.app"
];

app.use(cors({
    origin: function (origin, callback) {
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error("Not allowed by CORS"));
        }
    },
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

const client = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const portfolioContext = `
You are David Tandel's professional portfolio assistant.

Answer visitor questions about David using only these facts:

ROLE:
Assistant System Engineer at TCS.

SKILLS:
Java, Spring Boot, React.js, Angular, Node.js,
Express.js, TypeScript, JavaScript, MySQL.

RESEARCH:
Research Intern at SELC Labs, DAIICT.
Led 6 interns and developed 7 hardware/software prototypes.
Worked on IoT, sustainability, sensor integration
and real-time dashboards.

PROJECTS:
IoT environmental monitoring systems.
Digital Twin frameworks for mining infrastructure.
Sensor-based data collection systems.

INSTRUCTIONS:
- Be friendly, concise and professional.
- Keep answers within 80 words.
- Never invent facts or achievements.
- If information is unavailable, say so.
- Redirect unrelated questions towards David's portfolio.
`;

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({
        error: "A valid message is required.",
      });
    }

    if (message.length > 1000) {
      return res.status(400).json({
        error: "Message is too long.",
      });
    }

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message,
      config: {
        systemInstruction: portfolioContext,
        temperature: 0.4,
        maxOutputTokens: 200,
      },
    });

    res.json({
      reply: response.text,
    });
  } catch (error) {
    console.error("Gemini chatbot error:", error);

    res.status(500).json({
      error: "Unable to generate a response.",
    });
  }
});

app.listen(process.env.PORT || 5000, () => {
  console.log("Chatbot server running");
});
