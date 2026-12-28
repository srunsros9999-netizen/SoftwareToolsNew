// ផ្ញើដំណឹងបញ្ជាទិញទៅ Telegram។ Token នៅក្នុង Vercel > Environment Variables
// កុំដាក់ Token ក្នុងកូដ
const token = process.env.TELEGRAM_BOT_TOKEN;
const chatId = process.env.TELEGRAM_CHAT_ID;

const clean = (value, max = 200) => String(value ?? "").replace(/\s+/g, " ").slice(0, max);

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });
  if (!token || !chatId) return res.status(503).json({ error: "Telegram is not connected" });

  const { name, phone, items, price, imageUrl } = req.body || {};
  if (!name || !phone || !Array.isArray(items) || !items.length) {
    return res.status(400).json({ error: "Bad order" });
  }

  const text = [
    "🚨 មានការបញ្ជាទិញថ្មី!",
    "",
    "👤 អតិថិជន: " + clean(name),
    "📞 លេខ: " + clean(phone),
    "📦 ទំនិញ: " + items.slice(0, 30).map((i) => clean(i, 60)).join(", "),
    "💰 តម្លៃ: " + clean(price, 20),
    "📄 វិក្កយបត្រ: " + clean(imageUrl, 500),
    "",
    "⚠️ សូមឆែកវិក្កយបត្រក្នុង Google Sheet ម្តងទៀត!",
  ].join("\n");

  try {
    const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    if (!response.ok) throw new Error("Telegram " + response.status);
    res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err.message);
    res.status(502).json({ error: "Could not notify" });
  }
};
