import axios from "axios"
import Chat from "../models/Chat.js"
import User from "../models/User.js"
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});


export const textMessageController = async (req, res) => {
  try {
    const userId = req.user._id;

    // Check available credits
    if (req.user.credits < 1) {
      return res.json({
        success: false,
        message: "You don't have enough credits",
      });
    }

    const { chatId, prompt } = req.body;

    // Validate prompt
    if (!prompt || !prompt.trim()) {
      return res.json({
        success: false,
        message: "Please enter a message",
      });
    }

    // Find user's conversation
    const chat = await Chat.findOne({
      userId,
      _id: chatId,
    });

    if (!chat) {
      return res.json({
        success: false,
        message: "Chat not found",
      });
    }

    // Get previous text conversation history
    // Exclude generated images from AI conversation context
    const conversationHistory = chat.messages
      .filter(
        (message) =>
          !message.isImage &&
          ["user", "assistant"].includes(message.role) &&
          typeof message.content === "string" &&
          message.content.trim()
      )
      .slice(-50)
      .map((message) => ({
        role: message.role,
        content: message.content,
      }));

    // Add current prompt to API conversation
    const apiMessages = [
      ...conversationHistory,
      {
        role: "user",
        content: prompt.trim(),
      },
    ];

    // OpenRouter API call
    const completion = await openai.chat.completions.create({
      model: process.env.OPENROUTER_MODEL,
      messages: apiMessages,
    });

    const replyText = completion.choices?.[0]?.message?.content;

    if (typeof replyText !== "string" || !replyText.trim()) {
      throw new Error("AI returned an empty response. Please try again.");
    }

    // Prepare messages
    const userMessage = {
      role: "user",
      content: prompt.trim(),
      timestamp: Date.now(),
      isImage: false,
    };

    const reply = {
      role: "assistant",
      content: replyText.trim(),
      timestamp: Date.now(),
      isImage: false,
    };

    // Save both messages in MongoDB
    chat.messages.push(userMessage);
    chat.messages.push(reply);

    await chat.save();

    // Deduct one credit after successful response
    await User.updateOne(
      { _id: userId },
      { $inc: { credits: -1 } }
    );

    return res.json({
      success: true,
      reply,
    });

  } catch (error) {
    console.error("Text Generation Error:", error);

    return res.json({
      success: false,
      message: error.message || "Text generation failed",
    });
  }
};



const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const imageMessageController = async (req, res) => {
  try {
    const userId = req.user._id;

    if (req.user.credits < 2) {
      return res.status(403).json({
        success: false,
        message: "You don't have enough credits to use this feature"
      });
    }

    const { prompt, chatId, isPublished } = req.body;

    if (!prompt?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter an image prompt"
      });
    }

    const chat = await Chat.findOne({ userId, _id: chatId });

    if (!chat) {
      return res.status(404).json({
        success: false,
        message: "Chat not found"
      });
    }

    // Create a unique ImageKit generation URL
    const endpoint = process.env.IMAGEKIT_URL_ENDPOINT.replace(/\/+$/, '');

    const encodedPrompt = encodeURIComponent(prompt.trim());
    const fileName = `${Date.now()}.png`;

    const generatedImageUrl =
      `${endpoint}/ik-genimg-prompt-${encodedPrompt}/quickgpt/${fileName}?tr=w-800,h-800`;

    // Wait for ImageKit to finish generating the image
    let imageResponse = null;
    const maxAttempts = 20;

    for (let attempt = 1; attempt <= maxAttempts; attempt++) {

      imageResponse = await axios.get(generatedImageUrl, {
        responseType: "arraybuffer",
        timeout: 30000
      });

      const isIntermediate =
        String(imageResponse.headers["is-intermediate-response"])
          .toLowerCase() === "true";

      if (!isIntermediate) {
        break;
      }

      if (attempt === maxAttempts) {
        throw new Error(
          "Image generation timed out. Please try again."
        );
      }

      // Wait 3 seconds before checking again
      await sleep(3000);
    }

    // Validate that ImageKit actually returned an image
    const contentType = imageResponse.headers["content-type"] || "";

    if (!contentType.toLowerCase().startsWith("image/")) {
      throw new Error(
        "ImageKit did not return a valid image. Please try again."
      );
    }

    // Save user prompt and generated image
    const reply = {
      role: "assistant",
      content: generatedImageUrl,
      timestamp: Date.now(),
      isImage: true,
      isPublished: Boolean(isPublished)
    };

    chat.messages.push({
      role: "user",
      content: prompt,
      timestamp: Date.now(),
      isImage: false
    });

    chat.messages.push(reply);

    await chat.save();

    // Deduct credits only after successful generation
    await User.updateOne(
      { _id: userId },
      { $inc: { credits: -2 } }
    );

    return res.json({
      success: true,
      reply
    });

  } catch (error) {
    console.error("Image Generation Error:", error.message);

    return res.status(500).json({
      success: false,
      message: error.message || "Image generation failed"
    });
  }
};

