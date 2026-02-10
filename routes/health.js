const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.status(200).json({
    is_success: true,
    official_email: "geetansha1206.be23@chitkarauniversity.edu.in"
  });
});

module.exports = router;
