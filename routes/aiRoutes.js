const express = require("express");
const router = express.Router();

const axios = require("axios");

// 🌱 AI DETECTION ROUTE
router.post("/detect", async (req, res) => {
  try {

    const { imageUrl } = req.body;

    console.log("IMAGE URL:", imageUrl);

    if (!imageUrl) {
      return res.status(400).json({
        error: "imageUrl is required",
      });
    }

    const response = await axios.post(
      "https://serverless.roboflow.com/sebastians-workspace-1thkz/workflows/plant-disease-detector-1779033140181",
      {
        api_key: process.env.ROBOFLOW_API_KEY,

        inputs: {
          image: imageUrl, // ✅ CLEAN FORMAT
        },
      }
    );

    const prediction =
      response.data?.outputs?.[0]?.predictions?.[0];

    res.json({
      disease: prediction?.class || "Unknown",
      confidence: prediction?.confidence
        ? `${(prediction.confidence * 100).toFixed(2)}%`
        : "0%",
    });

  } catch (error) {

    console.log(
      "ROBOFLOW ERROR:",
      error.response?.data || error.message
    );

    res.status(500).json({
      error: "AI detection failed",
      details: error.response?.data || error.message,
    });
  }
});

module.exports = router;