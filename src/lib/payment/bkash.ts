import { paymentConfig, BkashTokenResponse, BkashPaymentResponse } from './config'

let cachedToken: { token: string; expiresAt: number } | null = null

async function getBkashToken(): Promise<string> {
  const { username, password, appKey, appSecret, baseUrl } = paymentConfig.bkash
  
  // Check if we have a valid cached token
  if (cachedToken && cachedToken.expiresAt > Date.now()) {
    return cachedToken.token
  }
  
  try {
    const response = await fetch(`${baseUrl}/tokenized/checkout/token/grant`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        username: username,
        password: password,
      },
      body: JSON.stringify({
        app_key: appKey,
        app_secret: appSecret,
      }),
    })
    
    const data: BkashTokenResponse = await response.json()
    
    if (data.id_token) {
      // Cache token with 5 minute buffer before expiry
      cachedToken = {
        token: data.id_token,
        expiresAt: Date.now() + (data.expires_in - 300) * 1000,
      }
      return data.id_token
    }
    
    throw new Error('Failed to get bKash token')
  } catch (error) {
    console.error('bKash token error:', error)
    throw error
  }
}

interface BkashPaymentParams {
  amount: number
  merchantInvoiceNumber: string
  callbackUrl: string
}

export async function initiateBkashPayment(params: BkashPaymentParams): Promise<BkashPaymentResponse> {
  const { appKey, baseUrl } = paymentConfig.bkash
  const token = await getBkashToken()
  
  try {
    const response = await fetch(`${baseUrl}/tokenized/checkout/create`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: token,
        'x-app-key': appKey,
      },
      body: JSON.stringify({
        mode: '0011',
        payerReference: params.merchantInvoiceNumber,
        callbackURL: params.callbackUrl,
        amount: params.amount.toString(),
        currency: 'BDT',
        intent: 'sale',
        merchantInvoiceNumber: params.merchantInvoiceNumber,
      }),
    })
    
    const data: BkashPaymentResponse = await response.json()
    
    if (data.errorMessage) {
      throw new Error(data.errorMessage)
    }
    
    return data
  } catch (error) {
    console.error('bKash payment initiation error:', error)
    throw error
  }
}

export async function executeBkashPayment(paymentId: string): Promise<BkashPaymentResponse> {
  const { appKey, baseUrl } = paymentConfig.bkash
  const token = await getBkashToken()
  
  try {
    const response = await fetch(`${baseUrl}/tokenized/checkout/execute`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: token,
        'x-app-key': appKey,
      },
      body: JSON.stringify({
        paymentID: paymentId,
      }),
    })
    
    const data: BkashPaymentResponse = await response.json()
    return data
  } catch (error) {
    console.error('bKash payment execution error:', error)
    throw error
  }
}

export async function queryBkashPayment(paymentId: string): Promise<BkashPaymentResponse> {
  const { appKey, baseUrl } = paymentConfig.bkash
  const token = await getBkashToken()
  
  try {
    const response = await fetch(`${baseUrl}/tokenized/checkout/payment/status`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        Authorization: token,
        'x-app-key': appKey,
      },
      body: JSON.stringify({
        paymentID: paymentId,
      }),
    })
    
    const data: BkashPaymentResponse = await response.json()
    return data
  } catch (error) {
    console.error('bKash payment query error:', error)
    throw error
  }
}
