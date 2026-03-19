// BulkSMSBD SMS Service Integration
// API Documentation: https://bulksmsbd.com/api-v3/

const BULKSMSBD_API_KEY = process.env.BULKSMSBD_API_KEY || ''
const BULKSMSBD_SENDER_ID = process.env.BULKSMSBD_SENDER_ID || '8809617611111'

interface SMSResponse {
  success: boolean
  message?: string
  error?: string
}

interface SMSBalanceResponse {
  balance: number
  error?: string
}

// Send SMS via BulkSMSBD
export async function sendSMS(phone: string, message: string): Promise<SMSResponse> {
  if (!BULKSMSBD_API_KEY) {
    console.warn('BulkSMSBD API key not configured')
    return { success: false, error: 'SMS service not configured' }
  }

  // Format phone number (ensure it starts with 880)
  let formattedPhone = phone.replace(/[^0-9]/g, '')
  if (formattedPhone.startsWith('0')) {
    formattedPhone = '880' + formattedPhone.substring(1)
  } else if (!formattedPhone.startsWith('880')) {
    formattedPhone = '880' + formattedPhone
  }

  try {
    const url = new URL('https://bulksmsbd.net/api/smsapi')
    url.searchParams.append('api_key', BULKSMSBD_API_KEY)
    url.searchParams.append('type', 'text')
    url.searchParams.append('number', formattedPhone)
    url.searchParams.append('senderid', BULKSMSBD_SENDER_ID)
    url.searchParams.append('message', message)

    const response = await fetch(url.toString(), {
      method: 'GET',
    })

    const data = await response.json()

    if (data.response_code === 202 || data.response_code === '202') {
      return { success: true, message: 'SMS sent successfully' }
    } else {
      console.error('SMS send error:', data)
      return { 
        success: false, 
        error: data.error_message || 'Failed to send SMS' 
      }
    }
  } catch (error) {
    console.error('SMS send error:', error)
    return { success: false, error: 'Failed to connect to SMS service' }
  }
}

// Send order confirmation SMS
export async function sendOrderConfirmationSMS(
  phone: string,
  orderNumber: string,
  total: number
): Promise<SMSResponse> {
  const message = `UBAQ Fragrance: আপনার অর্ডার ${orderNumber} গৃহীত হয়েছে। মোট: ৳${total.toLocaleString()}। শীঘ্রই ডেলিভারি পাবেন। ধন্যবাদ!`
  
  return sendSMS(phone, message)
}

// Send order status update SMS
export async function sendOrderStatusSMS(
  phone: string,
  orderNumber: string,
  status: string
): Promise<SMSResponse> {
  const statusMessages: Record<string, string> = {
    processing: `UBAQ Fragrance: আপনার অর্ডার ${orderNumber} প্রসেসিং হচ্ছে।`,
    shipped: `UBAQ Fragrance: আপনার অর্ডার ${orderNumber} শিপড হয়েছে। শীঘ্রই পাবেন।`,
    delivered: `UBAQ Fragrance: আপনার অর্ডার ${orderNumber} ডেলিভারি সম্পন্ন। ধন্যবাদ!`,
    cancelled: `UBAQ Fragrance: আপনার অর্ডার ${orderNumber} বাতিল হয়েছে।`,
  }

  const message = statusMessages[status] || `UBAQ Fragrance: আপনার অর্ডার ${orderNumber} আপডেট: ${status}`
  
  return sendSMS(phone, message)
}

// Check SMS balance
export async function getSMSBalance(): Promise<SMSBalanceResponse> {
  if (!BULKSMSBD_API_KEY) {
    return { balance: 0, error: 'SMS service not configured' }
  }

  try {
    const url = new URL('https://bulksmsbd.net/api/getBalanceApi')
    url.searchParams.append('api_key', BULKSMSBD_API_KEY)

    const response = await fetch(url.toString(), {
      method: 'GET',
    })

    const data = await response.json()

    if (data.balance) {
      return { balance: parseFloat(data.balance) }
    } else {
      return { balance: 0, error: data.error_message || 'Failed to get balance' }
    }
  } catch (error) {
    console.error('SMS balance error:', error)
    return { balance: 0, error: 'Failed to connect to SMS service' }
  }
}

// Check if SMS is configured
export function isSMSConfigured(): boolean {
  return !!(BULKSMSBD_API_KEY && BULKSMSBD_SENDER_ID)
}

// Get SMS configuration status
export function getSMSConfigStatus() {
  return {
    configured: isSMSConfigured(),
    senderId: BULKSMSBD_SENDER_ID ? `${BULKSMSBD_SENDER_ID.slice(0, 4)}****` : 'Not configured',
  }
}
