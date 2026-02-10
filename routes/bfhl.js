const express = require("express");
const router = express.Router();

const {
  fibonacci,
  prime,
  hcf,
  lcm,
  aiAnswer
} = require("../utils/helpers");

router.get("/", (req, res) => {
  res.status(405).json({
    is_success: false,
    message: "Use POST method"
  });
});


router.post("/", async (req, res) => {
  try {
    const body = req.body;
    const keys = Object.keys(body);

    if (keys.length !== 1) {
      return res.status(400).json({
        is_success: false,
        message: "Exactly one key is required"
      });
    }

    const key = keys[0];
    let data;

    switch (key) {
      case "fibonacci":
        data = fibonacci(body[key]);
        break;
      case "prime":
        data = prime(body[key]);
        break;
      case "hcf":
        data = hcf(body[key]);
        break;
      case "lcm":
        data = lcm(body[key]);
        break;
      case "AI":
        data = await aiAnswer(body[key]);
        break;
      default:
        return res.status(400).json({
          is_success: false,
          message: "Invalid key"
        });
    }

    res.status(200).json({
      is_success: true,
      official_email: "geetansha1206.be23@chitkarauniversity.edu.in",
      data
    });

  } catch (err) {
    res.status(500).json({
      is_success: false,
      message: err.message
    });
  }
});

module.exports = router;
