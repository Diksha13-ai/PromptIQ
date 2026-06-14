const Chat = require("../models/Chat");
const Message = require("../models/Message");

const {
  generateResponse,
} = require("../services/geminiService");

exports.sendMessage = async (req, res) => {
  try {
   
    const { message } = req.body;

console.log("MESSAGE =", message);
console.log("TYPE =", typeof message);

    const aiResponse = await generateResponse(message);

    res.json({
      success: true,
      userMessage: message,
      aiResponse,
    });
  } catch (error) {
    console.error("CHAT ERROR:", error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};