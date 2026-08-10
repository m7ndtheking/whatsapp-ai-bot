const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
  res.send("🤖 WhatsApp AI Bot is running!");
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    bot: "whatsapp-ai-bot"
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Bot server running on port ${PORT}`);
});
