const express = require("express");

const router = express.Router();

const {
  stkPush,
} = require("../services/mpesaService");

router.post("/stk", async (req, res) => {

  try {

    console.log("📩 Incoming Body:");
    console.log(req.body);

    const { phone, amount } =
      req.body;

    if (!phone || !amount) {

      return res.status(400).json({
        message:
          "Phone and amount required",
      });
    }

    console.log("📱 Phone:", phone);
    console.log("💰 Amount:", amount);

    const response =
      await stkPush(phone, amount);

    console.log("✅ STK RESPONSE:");
    console.log(response);

    res.json(response);

  } catch (error) {

    console.log("🔥 MPESA ERROR:");

    console.log(
      error.response?.data ||
      error.message
    );

    res.status(500).json({
      message:
        error.response?.data ||
        error.message,
    });
  }
});

module.exports = router;