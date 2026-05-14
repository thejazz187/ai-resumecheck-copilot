import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { invokeClaude } from "./bedrock.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Running");
});

app.post("/ask-ai", async (req, res) => {
  try {
    console.log("POST route hit");

    const { prompt } = req.body;

    const result = await invokeClaude(prompt);

    res.json({
      success: true,
      response: result,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});