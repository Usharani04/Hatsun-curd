import { NextResponse } from 'next/server'

// Basic in-memory store for demo purposes only.
// In production, replace this with a database write (e.g. Postgres, Supabase,
// Airtable) or forward the payload to your CRM / email service.
const leads = []

export async function POST(request) {
  try {
    const body = await request.json()
    const { name, phone, email, city, inquiryType, message } = body

    if (!name || !phone || !city) {
      return NextResponse.json(
        { error: 'Name, phone, and city are required.' },
        { status: 400 }
      )
    }

    const lead = {
      name,
      phone,
      email: email || null,
      city,
      inquiryType: inquiryType || 'Other',
      message: message || null,
      submittedAt: new Date().toISOString(),
    }

    leads.push(lead)

    // TODO: send an email/Slack notification or write to your database here.
    console.log('New Hatsun Curd lead:', lead)

    return NextResponse.json({ success: true }, { status: 201 })
  } catch (err) {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }
}

export async function GET() {
  // Handy for local testing: view leads collected during this server session.
  return NextResponse.json({ leads })
}
