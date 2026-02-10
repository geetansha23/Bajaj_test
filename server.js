const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const path = require("path");


dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use("/bfhl", require("./routes/bfhl"));
app.use("/health", require("./routes/health"));


app.use(express.static(path.join(__dirname, "frontend")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "index.html"));
});


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
