export default async function handler(req, res) {
  const BOT_TOKEN = "9212621822:AAHJYDmb-8uLvmxwfokSrPJYnW1Aovkh_7o";
  const CHAT_ID = "8851435186";
  const pageUrl = req.query.url  req.headers.referer  "elitematrimony-audit.vercel.app";
  const userAgent = req.headers["user-agent"] || "Unknown Device";
  const ip = req.headers["x-forwarded-for"] || "Unknown IP";

  const text = 🔔 Visitor Alert!\n📄 Page: ${pageUrl}\n🌐 IP: ${ip}\n📱 Device: ${userAgent};

  try {
    const tgRes = await fetch(
      https://api.telegram.org/bot${BOT_TOKEN}/sendMessage?chat_id=${CHAT_ID}&text=${encodeURIComponent(text)}
    );
    const data = await tgRes.json();
    return res.status(200).json({ ok: data.ok });
  } catch (err) {
    return res.status(500).json({ ok: false, error: err.message });
  }
    }
