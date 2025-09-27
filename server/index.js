import express from "express";
import axios from "axios";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

app.post("/api/suggestion", async (req, res) => {
  try {
    const { prompt, language } = req.body;

    const systemPrompt = `You are assisting a citizen filling out a financial support application.
    Always respond in ${language === "ar" ? "Arabic" : "English"}.`;

    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: prompt },
        ],
        max_tokens: 200,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        },
      }
    );

    res.json({
      suggestion: response.data.choices[0].message.content.trim(),
    });

    /* Using Ollama with the Mistral model.
       Make sure you have Ollama installed locally and run:
      => ollama pull mistral
      => ollama run mistral
       Ollama must be running on localhost:11434 for this to work.
    */

    // const response = await axios.post("http://localhost:11434/api/generate", {
    //   model: "mistral",
    //   prompt,
    //   stream: false, // Disable streaming to get complete response
    // });

    // // Handle the response properly
    // const suggestion = response.data.response || "No response generated";
    // res.json({ suggestion });
  } catch (error) {
    console.error("OpenAI API error:", error.response?.data || error.message);

    res.status(error.response?.status || 500).json({
      error:
        error.response?.data?.error?.message || "Failed to fetch suggestion",
    });
  }
});

app.post("/api/submit", async (req, res) => {
  try {
    const formData = req.body;
    console.log("Form submission:", formData);

    //2s delay to simulate real time experience
    await delay(2000);

    return res.json({
      success: true,
      message: "Form submitted successfully",
    });
  } catch (error) {
    console.error("Form submission error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to submit form",
    });
  }
});

app.listen(process.env.PORT, () => {
  console.log(`Server running at http://localhost:${process.env.PORT}`);
});
