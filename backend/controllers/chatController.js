const Chat = require("../models/Chat");
const getAIResponse = require("../services/groqService");

const askQuestion = async (req, res) => {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({ error: "Question is required" });
    }

    const answer = await getAIResponse(question);

    // Save to DB
    const newChat = new Chat({ question, answer });
    await newChat.save();

    res.json({ answer });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Something went wrong" });
  }
};

module.exports = { askQuestion };