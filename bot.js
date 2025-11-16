const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Drop UC Bot ishlayapti!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server run: " + PORT);
});
