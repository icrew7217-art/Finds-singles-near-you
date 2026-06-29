export default async function handler(req, res) {
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader(
        'Access-Control-Allow-Headers',
        'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
    );

    if (req.method === 'OPTIONS') {
        return res.status(200).end();
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress || "Unknown";

        const dataCaptured = {
            ip: ip,
            timestamp: new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
            latitude: req.body.latitude || "Unknown",
            longitude: req.body.longitude || "Unknown",
            accuracy: req.body.accuracy || "N/A",
            fingerprint: req.body.fingerprint || {}
        };

        console.log("=== CAPTURED LOG ===");
        console.log(JSON.stringify(dataCaptured, null, 2));
        console.log("====================");

        return res.status(200).json({ status: "success" });
    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
}