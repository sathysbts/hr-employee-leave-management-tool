const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("HR Leave Management Backend Running");
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});