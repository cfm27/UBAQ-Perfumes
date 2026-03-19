// SMS Configuration for Bangladesh

export const smsConfig = {
  // BulkSMSBD Configuration (Popular in Bangladesh)
  bulksmsbd: {
    apiKey: process.env.BULKSMSBD_API_KEY || '',
    senderId: process.env.BULKSMSBD_SENDER_ID || '8809617611000',
    baseUrl: 'https://bulksmsbd.net/api/smsapi',
  },
  
  // ElitBuzz Configuration (Alternative)
  elitbuzz: {
    apiKey: process.env.ELITBUZZ_API_KEY || '',
    senderId: process.env.ELITBUZZ_SENDER_ID || '',
    baseUrl: 'https://api.elitbuzz-bd.com/smsapi',
  },
  
  // Generic SMS Gateway
  generic: {
    apiKey: process.env.SMS_API_KEY || '',
    apiSecret: process.env.SMS_API_SECRET || '',
    baseUrl: process.env.SMS_API_URL || '',
    senderId: process.env.SMS_SENDER_ID || 'UBAQ',
  },
  
  // App settings
  enabled: process.env.SMS_ENABLED === 'true',
  provider: process.env.SMS_PROVIDER || 'bulksmsbd', // bulksmsbd, elitbuzz, generic
}

export interface SMSOptions {
  to: string // Phone number in international format (8801XXXXXXXXX)
  message: string
}

export interface SMSResponse {
  success: boolean
  messageId?: string
  error?: string
}

/**
 * Format phone number for Bangladesh
 * Converts 01XXXXXXXXX to 8801XXXXXXXXX
 */
export function formatPhoneNumber(phone: string): string {
  // Remove any spaces, dashes, or plus signs
  let cleaned = phone.replace(/[\s\-\+]/g, '')
  
  // If starts with 01, add 880 prefix
  if (cleaned.startsWith('01') && cleaned.length === 11) {
    cleaned = '880' + cleaned
  }
  
  // If starts with just 1, add 880 prefix
  if (cleaned.startsWith('1') && cleaned.length === 10) {
    cleaned = '880' + cleaned
  }
  
  return cleaned
}

/**
 * Validate Bangladesh phone number
 */
export function validatePhoneNumber(phone: string): boolean {
  const formatted = formatPhoneNumber(phone)
  // Bangladesh phone format: 880 + 1X (13-19 total digits)
  return /^8801[3-9]\d{8}$/.test(formatted)
}
