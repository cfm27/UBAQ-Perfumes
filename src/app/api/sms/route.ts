import { NextRequest, NextResponse } from 'next/server'
import { sendSMS, smsTemplates, validatePhoneNumber, formatPhoneNumber } from '@/lib/sms'
import { smsConfig } from '@/lib/sms/config'

// Send SMS
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { action, phone, message, template, data } = body
    
    // Check if SMS is configured
    if (!smsConfig.enabled) {
      return NextResponse.json({
        error: 'SMS not configured',
        message: 'Set SMS_ENABLED=true and configure your SMS provider in environment variables',
        setupInstructions: {
          bulksmsbd: [
            '1. Sign up at https://bulksmsbd.com',
            '2. Get your API key from the dashboard',
            '3. Add to .env:',
            '   SMS_ENABLED=true',
            '   SMS_PROVIDER=bulksmsbd',
            '   BULKSMSBD_API_KEY=your_api_key',
            '   BULKSMSBD_SENDER_ID=8809617611000',
          ],
        },
      }, { status: 400 })
    }
    
    // Validate phone number
    if (!phone || !validatePhoneNumber(phone)) {
      return NextResponse.json({ 
        error: 'Invalid phone number. Use format: 01XXXXXXXXX or 8801XXXXXXXXX' 
      }, { status: 400 })
    }
    
    let smsMessage = message
    
    // Use template if provided
    if (template && data) {
      switch (template) {
        case 'orderConfirmation':
          smsMessage = smsTemplates.orderConfirmation(data)
          break
        case 'orderShipped':
          smsMessage = smsTemplates.orderShipped(data)
          break
        case 'orderDelivered':
          smsMessage = smsTemplates.orderDelivered(data)
          break
        case 'orderCancelled':
          smsMessage = smsTemplates.orderCancelled(data)
          break
        case 'paymentConfirmation':
          smsMessage = smsTemplates.paymentConfirmation(data)
          break
        default:
          return NextResponse.json({ error: 'Invalid template' }, { status: 400 })
      }
    }
    
    if (!smsMessage) {
      return NextResponse.json({ error: 'Message is required' }, { status: 400 })
    }
    
    const result = await sendSMS(phone, smsMessage)
    
    if (result.success) {
      return NextResponse.json({ 
        success: true, 
        message: 'SMS sent successfully',
        phone: formatPhoneNumber(phone),
      })
    }
    
    return NextResponse.json({ 
      error: result.error || 'Failed to send SMS' 
    }, { status: 400 })
  } catch (error) {
    console.error('SMS API error:', error)
    return NextResponse.json({
      error: 'Failed to send SMS',
      details: error instanceof Error ? error.message : 'Unknown error',
    }, { status: 500 })
  }
}

// Get SMS configuration status
export async function GET() {
  return NextResponse.json({
    enabled: smsConfig.enabled,
    provider: smsConfig.provider,
    configured: smsConfig.enabled && (
      (smsConfig.provider === 'bulksmsbd' && !!smsConfig.bulksmsbd.apiKey) ||
      (smsConfig.provider === 'elitbuzz' && !!smsConfig.elitbuzz.apiKey) ||
      (smsConfig.provider === 'generic' && !!smsConfig.generic.apiKey)
    ),
    availableTemplates: [
      'orderConfirmation',
      'orderShipped', 
      'orderDelivered',
      'orderCancelled',
      'paymentConfirmation',
    ],
  })
}
