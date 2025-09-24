require("dotenv").config();
const express = require("express");
const app = express();
const port = 3000 || process.env.PORT;
// data base connectivity
const connectDB=require("./config/db.js");
app.get("/", (req, res) => {
  res.send(`welcome to Vingo Food delivery app that is runing on port ${port}`);
});

app.listen(port, () => {
  connectDB();
  console.log(
    `welcome to Vingo Food delivery app that is runing on port ${port}`
  );
});
