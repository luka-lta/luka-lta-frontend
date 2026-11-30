import type { VercelRequest, VercelResponse } from '@vercel/node'
import nodemailer from 'nodemailer'
import { parseContactMessage, toHtml, toText } from './_contact/message.js'

export default async function handler(req: VercelRequest, res: VercelResponse) {
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' })
    }

    const contact = parseContactMessage(req.body)
    if (contact === null) {
        return res.status(422).json({ error: 'Invalid input' })
    }

    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
        console.error('Missing SMTP env vars')
        return res.status(500).json({ error: 'Server misconfigured' })
    }

    const transporter = nodemailer.createTransport({
        host: 'smtp.hostinger.com',
        port: 587,
        secure: false,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    })

    try {
        await transporter.sendMail({
            from: `"Luka Dev Studio" <${process.env.SMTP_USER}>`,
            to: process.env.CONTACT_TO ?? 'luka@luka-lta.dev',
            replyTo: { name: contact.name, address: contact.email },
            subject: `Kontaktanfrage: ${contact.name}`,
            headers: {
                'X-Mailer': 'Luka Dev Studio Mailer',
                'X-Priority': '3',
            },
            html: toHtml(contact),
            text: toText(contact),
        })
    } catch (err) {
        console.error('SMTP error:', err)
        return res.status(500).json({ error: 'Failed to send email' })
    }

    return res.status(200).json({ success: true })
}
