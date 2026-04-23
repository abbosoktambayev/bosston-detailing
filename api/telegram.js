export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    const { name, phone, car } = req.body;
    
    const BOT_TOKEN = process.env.BOT_TOKEN;
    const CHAT_ID = process.env.CHAT_ID;

    if (!BOT_TOKEN || !CHAT_ID) {
         return res.status(500).json({ error: 'Server configuration error' });
    }

    const text = [
        '🚗 <b>Новая заявка с сайта!</b>',
        '',
        `👤 <b>Имя:</b> ${name}`,
        `📱 <b>Телефон:</b> ${phone}`,
        `🚘 <b>Авто:</b> ${car}`,
        '',
        `🕐 <b>Время:</b> ${new Date().toLocaleString('ru-RU', { timeZone: 'Asia/Almaty' })}`,
        '',
        '📌 <i>Источник: bosston-detailing.vercel.app</i>',
    ].join('\n');

    try {
        const response = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ chat_id: CHAT_ID, text: text, parse_mode: 'HTML' })
        });

        if (response.ok) {
            res.status(200).json({ success: true });
        } else {
            res.status(500).json({ error: 'Telegram API error' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}
