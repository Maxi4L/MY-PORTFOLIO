// Vercel serverless function: receives the contact form and emails it to you via Resend.
module.exports = async (req, res) => {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const { name = '', email = '', message = '', company = '' } = req.body || {};
  if (company) return res.status(200).json({ ok: true }); // honeypot: bots fill this in
  const n = String(name).trim().slice(0, 100), e = String(email).trim().slice(0, 150), m = String(message).trim().slice(0, 3000);
  if (!n || !/^\S+@\S+\.\S+$/.test(e) || m.length < 10) return res.status(400).json({ error: 'Invalid input' });

  const key = process.env.RESEND_API_KEY, to = process.env.CONTACT_TO;
  if (!key || !to) return res.status(500).json({ error: 'Email is not configured' });

  try {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || 'Portfolio <onboarding@resend.dev>',
        to: [to],
        reply_to: e,
        subject: `New project enquiry from ${n}`,
        text: `Name: ${n}\nEmail: ${e}\n\n${m}`
      })
    });
    if (!r.ok) return res.status(502).json({ error: 'Email service error' });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: 'Email service error' });
  }
};
