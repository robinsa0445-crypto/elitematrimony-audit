export default async function handler(req, res) {
  try {
    const token = "9212621822:AAHJYDmb-8uLvmxwfokSrPJYnW1Aovkh_7o";
    const chatId = "8851435186";
    const ip = req.headers["x-forwarded-for"] || "Unknown IP";
    const ua = req.headers["user-agent"] || "Unknown Device";
    const msg = "Visitor Alert!\nIP: " + ip + "\nDevice: " + ua;

    const url = "https://api.telegram.org/bot" + token + "/sendMessage?chat_id=" + chatId + "&text=" + encodeURIComponent(msg);
    const r = await fetch(url);
    const data = await r.json();

    res.status(200).json({ ok: true, telegram: data.ok });
  } catch (e) {
    res.status(200).json({ ok: false, error: String(e) });
  }
}
