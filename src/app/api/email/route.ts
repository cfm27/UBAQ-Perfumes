import { NextRequest, NextResponse } from 'next/server'
import { sendEmail, sendTestEmail } from '@/lib/email'
import { emailConfig } from '@/lib/email/config'

// Test email endpoint
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, to, subject, html, text } = body
    
    // Check if email is configured
    if (!emailConfig.resend.apiKey) {
      return NextResponse.json({
        error: 'Email not configured',
        message: 'Please add RESEND_API_KEY to your environment variables',
        setupInstructions: [
          '1. Sign up at https://resend.com',
          '2. Get your API key from the dashboard',
          '3. Add to .env: RESEND_API_KEY=re_xxxxx',
          '4. Verify your domain for production use',
        ],
      }, { status: 400 })
    }
    
    switch (action) {
      case 'test':
        // Send test email
        if (!to) {
          return NextResponse.json({ error: 'Email address required' }, { status: 400 })
        }
        const testResult = await sendTestEmail(to)
        return NextResponse.json(testResult)
        
      case 'send':
        // Send custom email
        if (!to || !subject || !html) {
          return NextResponse.json({ error: 'Missing required fields: to, subject, html' }, { status: 400 })
        }
        const sendResult = await sendEmail({ to, subject, html, text })
        return NextResponse.json(sendResult)
        
      default:
        return NextResponse.json({ error: 'Invalid action. Use "test" or "send"' }, { status: 400 })
    }
  } catch (error) {
    console.error('Email API error:', error)
    return NextResponse.json({
      error: 'Failed to process email request',
      details: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 })
  }
}

// Get email configuration status
export async function GET() {
  return NextResponse.json({
    configured: !!emailConfig.resend.apiKey,
    fromEmail: emailConfig.resend.fromEmail,
    fromName: emailConfig.resend.fromName,
    adminEmail: emailConfig.adminEmail,
  })
}
