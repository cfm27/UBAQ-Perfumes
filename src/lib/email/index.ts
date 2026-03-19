import { emailConfig, EmailOptions } from './config'

/**
 * Send an email using Resend API
 * 
 * Setup:
 * 1. Sign up at https://resend.com
 * 2. Get your API key from the dashboard
 * 3. Add to .env: RESEND_API_KEY=re_xxxxx
 * 4. Verify your domain for production use
 */
export async function sendEmail(options: EmailOptions): Promise<{ success: boolean; error?: string }> {
  const { apiKey, fromEmail, fromName } = emailConfig.resend
  
  if (!apiKey) {
    console.warn('Resend API key not configured. Email not sent.')
    return { success: false, error: 'Email service not configured' }
  }
  
  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `${fromName} <${fromEmail}>`,
        to: Array.isArray(options.to) ? options.to : [options.to],
        subject: options.subject,
        html: options.html,
        text: options.text,
        reply_to: options.replyTo,
      }),
    })
    
    const data = await response.json()
    
    if (!response.ok) {
      console.error('Resend API error:', data)
      return { success: false, error: data.message || 'Failed to send email' }
    }
    
    console.log('Email sent successfully:', data.id)
    return { success: true }
  } catch (error) {
    console.error('Email sending error:', error)
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/**
 * Send a test email to verify configuration
 */
export async function sendTestEmail(to: string): Promise<{ success: boolean; error?: string }> {
  return sendEmail({
    to,
    subject: 'Test Email from UBAQ Fragrance',
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <h1 style="color: #be185d;">Email Configuration Test</h1>
        <p>This is a test email from UBAQ Fragrance.</p>
        <p>If you're seeing this, your email configuration is working correctly!</p>
        <p style="color: #666; font-size: 14px; margin-top: 30px;">
          Sent at: ${new Date().toLocaleString()}
        </p>
      </div>
    `,
    text: `Test Email from UBAQ Fragrance\n\nThis is a test email. If you're seeing this, your email configuration is working correctly!\n\nSent at: ${new Date().toLocaleString()}`,
  })
}
