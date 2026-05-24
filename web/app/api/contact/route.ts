import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { z } from 'zod'

const schema = z.object({
  firstName: z.string().min(1),
  lastName: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(6),
  country: z.string().min(1),
  nationality: z.string().min(1),
  studyLevel: z.string().min(1),
  preferredIntake: z.string().min(1),
  howDidYouHear: z.string().optional(),
  message: z.string().min(10),
})

export async function POST(request: Request) {
  try {
    const body = schema.parse(await request.json())
    const resend = new Resend(process.env.RESEND_API_KEY)
    const to = process.env.CONTACT_EMAIL || 'info@sagerootsinternational.co.uk'
    const from = 'Sageroots International <onboarding@resend.dev>'
    const rows = Object.entries(body).map(([key, value]) => `<p><strong>${key}:</strong> ${value || '-'}</p>`).join('')

    await resend.emails.send({
      from,
      to,
      subject: `New consultation request from ${body.firstName} ${body.lastName}`,
      html: `<h2>New Sageroots consultation request</h2>${rows}`,
    })

    await resend.emails.send({
      from,
      to: body.email,
      subject: 'Thank you for contacting Sageroots International',
      html: `<p>Dear ${body.firstName},</p><p>Thank you for contacting Sageroots International. We'll respond within 24 hours.</p><p>Best regards,<br/>Sageroots International</p>`,
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Please check your details and try again.' }, { status: 400 })
    }
    return NextResponse.json({ error: 'Unable to send your application right now.' }, { status: 500 })
  }
}
