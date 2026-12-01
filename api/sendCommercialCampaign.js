import { Resend } from 'resend'
import { firstVisitEmail } from '../src/emails/firstVisitEmail.js'

const resend = new Resend(process.env.RESEND_API_KEY)
const CRM_ENDPOINT = 'https://script.google.com/macros/s/AKfycbw5T3csh4LfW82K0UJNDl6FEa1nR8Kb6z--lVyguYPVj6nxEKB1_FQpcaNHh-fOwGhlIA/exec'
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })
  try {
    const { recipients = [], subject, customMessage, marketPrice, marketComment } = req.body || {}
    if (!Array.isArray(recipients) || recipients.length === 0) return res.status(400).json({ error: 'No hay destinatarios.' })
    if (recipients.length > 50) return res.status(400).json({ error: 'Máximo 50 destinatarios por campaña. Divide la lista en varios envíos.' })
    if (!subject || !customMessage) return res.status(400).json({ error: 'Falta el asunto o el mensaje.' })
    const seen = new Set()
    const unique = recipients.filter(r => {
      const email = String(r.email || '').trim().toLowerCase()
      if (!EMAIL_RE.test(email) || seen.has(email)) return false
      seen.add(email)
      return true
    })
    let sent = 0
    const failures = []
    for (const recipient of unique) {
      const email = String(recipient.email).trim()
      const message = recipient.message || customMessage
      try {
        const result = await resend.emails.send({
          from: 'Arcoplaza Asesores <contacto@arcoplazaasesores.com>',
          to: email,
          subject: recipient.subject || subject,
          html: firstVisitEmail({
            clientName: recipient.name || '',
            marketPrice: marketPrice || '',
            marketComment: marketComment || '',
            customMessage: message
          })
        })
        if (result?.error) throw new Error(result.error.message || 'Resend rechazó el envío')
        sent++
        await fetch(CRM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            clientName: recipient.name || '',
            clientEmail: email,
            template: recipient.source === 'solar' ? 'Solar · campaña' : 'Commercial Email · campaña',
            message,
            status: 'Enviado',
            commercial: 'Arcoplaza Asesores'
          })
        })
      } catch (error) {
        failures.push({ email, error: error.message || 'Error de envío' })
      }
    }
    return res.status(200).json({ success: true, sent, failed: failures.length + (recipients.length - unique.length), failures })
  } catch (error) {
    console.error(error)
    return res.status(500).json({ error: 'Error procesando la campaña.' })
  }
}
