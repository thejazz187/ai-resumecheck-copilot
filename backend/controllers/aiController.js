import { invokeClaude } from "../bedrock.js";

export const analyzeResume = async (req, res) => {
  try {
    const { resume } = req.body;

    const prompt = `
    Analyze this resume.

    Give:
    1. Strengths
    2. Weaknesses
    3. Missing Skills
    4. ATS Suggestions

    Resume:
    ${resume}
    `;

    const result = await invokeClaude(prompt);
     res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const matchScore = async (req, res) => {
  try {
    const { resume, jobDescription } = req.body;

    const prompt = `
    Compare the following resume and job description.

    Return:
    1. Match Percentage
    2. Matching Skills
    3. Missing Skills
    4. Suggestions

    Resume:
    ${resume}

    Job Description:
    ${jobDescription}
    `;

    const result = await invokeClaude(prompt);

    res.json({ success: true, result });
  } catch (error) {
     res.status(500).json({ error: error.message });
  }
};

export const generateQuestions = async (req, res) => {
  try {
    const { resume } = req.body;

    const prompt = `
    Based on this resume generate:

    1. 5 HR Interview Questions
    2. 5 Technical Questions
    3. 5 Behavioral Questions

    Resume:
    ${resume}
    `;

    const result = await invokeClaude(prompt);

    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const roadmap = async (req, res) => {
  try {
    const { resume, jobDescription } = req.body;
const prompt = `
    Create a 7-day interview preparation roadmap.

    Resume:
    ${resume}

    Job Description:
    ${jobDescription}
    `;

    const result = await invokeClaude(prompt);

    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};