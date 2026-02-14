const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.send("Facebook Messenger Bot is running");
});

app.post("/webhook", (req, res) => {
  const entry = req.body.entry;
  if (entry) {
    entry.forEach(e => {
      const msg = e.messaging[0].message;
      if (msg && msg.text) {
        console.log("User said:", msg.text);
      }
    });
  }
  res.sendStatus(200);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Bot started on port " + PORT);
});
