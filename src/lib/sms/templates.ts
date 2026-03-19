import { formatPhoneNumber, smsConfig, validatePhoneNumber } from './config'

export interface OrderSMSTemplates {
  orderConfirmation: (data: {
    customerName: string
    orderNumber: string
    total: number
    items: number
    paymentMethod: string
  }) => string
  
  orderShipped: (data: {
    customerName: string
    orderNumber: string
    trackingNumber?: string
  }) => string
  
  orderDelivered: (data: {
    customerName: string
    orderNumber: string
  }) => string
  
  orderCancelled: (data: {
    customerName: string
    orderNumber: string
    reason?: string
  }) => string
  
  paymentConfirmation: (data: {
    customerName: string
    orderNumber: string
    amount: number
    transactionId?: string
  }) => string
}

export const smsTemplates: OrderSMSTemplates = {
  orderConfirmation: (data) => {
    const paymentText = data.paymentMethod === 'cod' 
      ? 'Pay on delivery' 
      : 'Paid online'
    return `Dear ${data.customerName}, your UBAQ order #${data.orderNumber} has been placed! ${data.items} item(s), Total: ৳${data.total.toLocaleString()}. ${paymentText}. Thank you for shopping with UBAQ Fragrance!`
  },
  
  orderShipped: (data) => {
    const trackingText = data.trackingNumber 
      ? ` Tracking: ${data.trackingNumber}.` 
      : ''
    return `Great news ${data.customerName}! Your UBAQ order #${data.orderNumber} has been shipped.${trackingText} You'll receive it soon. Thank you for shopping with UBAQ Fragrance!`
  },
  
  orderDelivered: (data) => {
    return `Dear ${data.customerName}, your UBAQ order #${data.orderNumber} has been delivered! Thank you for shopping with UBAQ Fragrance. We hope you enjoy your purchase!`
  },
  
  orderCancelled: (data) => {
    const reasonText = data.reason ? ` Reason: ${data.reason}.` : ''
    return `Dear ${data.customerName}, your UBAQ order #${data.orderNumber} has been cancelled.${reasonText} If you have questions, contact us at 01XXX-XXXXXX.`
  },
  
  paymentConfirmation: (data) => {
    const transactionText = data.transactionId 
      ? ` Transaction ID: ${data.transactionId}.` 
      : ''
    return `Dear ${data.customerName}, payment of ৳${data.amount.toLocaleString()} for order #${data.orderNumber} has been confirmed.${transactionText} Thank you for shopping with UBAQ Fragrance!`
  },
}

/**
 * Send SMS via BulkSMSBD (Bangladesh)
 */
export async function sendSMSViaBulkSMSBD(phone: string, message: string): Promise<{ success: boolean; error?: string }> {
  const { apiKey, senderId, baseUrl } = smsConfig.bulksmsbd
  
  if (!apiKey) {
    return { success: false, error: 'BulkSMSBD API key not configured' }
  }
  
  const formattedPhone = formatPhoneNumber(phone)
  
  try {
    const params = new URLSearchParams({
      api_key: apiKey,
      type: 'text',
      number: formattedPhone,
      senderid: senderId,
      message: message,
    })
    
    const response = await fetch(`${baseUrl}?${params.toString()}`)
    const data = await response.json()
    
    // BulkSMSBD success response code is 202
    if (data.response_code === 202 || data.response_code === '202') {
      return { success: true }
    }
    
    return { success: false, error: data.error_message || 'Failed to send SMS' }
  } catch (error) {
    console.error('BulkSMSBD error:', error)
    return { success: false, error: error instanceof Error ? error.message : 'Unknown error' }
  }
}

/**
 * Send SMS - main function that routes to configured provider
 */
export async function sendSMS(phone: string, message: string): Promise<{ success: boolean; error?: string }> {
  // Validate phone number first
  if (!validatePhoneNumber(phone)) {
    return { success: false, error: 'Invalid phone number format' }
  }
  
  const provider = smsConfig.provider
  
  switch (provider) {
    case 'bulksmsbd':
      return sendSMSViaBulkSMSBD(phone, message)
    case 'elitbuzz':
      // Not implemented yet
      return { success: false, error: 'ElitBuzz provider not implemented. Use bulksmsbd.' }
    default:
      return { success: false, error: `SMS provider '${provider}' not implemented` }
  }
}

// Re-export utilities
export { formatPhoneNumber, validatePhoneNumber }
