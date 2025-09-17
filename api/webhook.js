import Sentiment from "sentiment";
import fetch from "node-fetch";

const sentiment = new Sentiment();

// 🌍 Translate text (using LibreTranslate free API)
async function translate(text, targetLang = "en") {
  try {
    const res = await fetch("https://libretranslate.de/translate", {
      method: "POST",
      body: JSON.stringify({ q: text, source: "auto", target: targetLang }),
      headers: { "Content-Type": "application/json" },
    });
    const data = await res.json();
    return data.translatedText;
  } catch (err) {
    console.error("Translation error:", err);
    return text;
  }
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).send("Method Not Allowed");
  }

  const userMessage = req.body.queryResult.queryText;

  // Sentiment analysis
  const analysis = sentiment.analyze(userMessage);

  let responseText = "I’m here to listen 💙";
  if (analysis.score < -2) {
    responseText =
      "It sounds like you’re going through something heavy 💔. You are not alone. Would you like me to share coping strategies?";
  } else if (analysis.score > 2) {
    responseText = "I’m glad to hear that 🌸. Keep spreading positivity!";
  }

  // Translate bot response back to user’s language
  const translatedResponse = await translate(responseText, "auto");

  return res.json({
    fulfillmentText: translatedResponse,
  });
}
"" 
