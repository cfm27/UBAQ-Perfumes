import { NextRequest, NextResponse } from 'next/server'

// SSLCommerz Configuration
const SSLC_STORE_ID = process.env.SSL_COMMERZ_STORE_ID || ''
const SSLC_STORE_PASSWORD = process.env.SSL_COMMERZ_STORE_PASSWORD || ''
const SSLC_IS_SANDBOX = process.env.SSL_COMMERZ_IS_SANDBOX === 'true'

// SSLCommerz API URLs
const SSLC_BASE_URL = SSLC_IS_SANDBOX 
  ? 'https://sandbox.sslcommerz.com' 
  : 'https://securepay.sslcommerz.com'

interface PaymentParams {
  totalAmount: number
  currency: string
  tranId: string
  successUrl: string
  failUrl: string
  cancelUrl: string
  cusName: string
  cusEmail: string
  cusPhone: string
  cusAdd1: string
  cusCity: string
  cusCountry: string
  shippingMethod: string
  productName: string
  productCategory: string
  productProfile: string
}

interface PaymentResponse {
  status: string
  failedreason?: string
  GatewayPageURL?: string
  sessionkey?: string
}

// Initialize Payment Session
export async function initPayment(params: PaymentParams): Promise<PaymentResponse> {
  const formData = new URLSearchParams()
  
  formData.append('store_id', SSLC_STORE_ID)
  formData.append('store_passwd', SSLC_STORE_PASSWORD)
  formData.append('total_amount', params.totalAmount.toString())
  formData.append('currency', params.currency)
  formData.append('tran_id', params.tranId)
  formData.append('success_url', params.successUrl)
  formData.append('fail_url', params.failUrl)
  formData.append('cancel_url', params.cancelUrl)
  formData.append('cus_name', params.cusName)
  formData.append('cus_email', params.cusEmail)
  formData.append('cus_phone', params.cusPhone)
  formData.append('cus_add1', params.cusAdd1)
  formData.append('cus_city', params.cusCity)
  formData.append('cus_country', params.cusCountry)
  formData.append('shipping_method', params.shippingMethod)
  formData.append('product_name', params.productName)
  formData.append('product_category', params.productCategory)
  formData.append('product_profile', params.productProfile)

  try {
    const response = await fetch(`${SSLC_BASE_URL}/gwprocess/v4/api.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    })

    const data = await response.json()
    return data
  } catch (error) {
    console.error('SSLCommerz init error:', error)
    return {
      status: 'FAILED',
      failedreason: 'Failed to connect to payment gateway',
    }
  }
}

// Validate Payment (IPN - Instant Payment Notification)
export async function validatePayment(valId: string): Promise<{
  status: string
  tran_id?: string
  amount?: string
  currency?: string
}> {
  const formData = new URLSearchParams()
  formData.append('val_id', valId)
  formData.append('store_id', SSLC_STORE_ID)
  formData.append('store_passwd', SSLC_STORE_PASSWORD)
  formData.append('format', 'json')

  try {
    const response = await fetch(`${SSLC_BASE_URL}/validator/api/validationserverAPI.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    })

    const data = await response.json()
    return data
  } catch (error) {
    console.error('SSLCommerz validation error:', error)
    return { status: 'FAILED' }
  }
}

// Generate Transaction ID
export function generateTranId(): string {
  const timestamp = Date.now().toString(36)
  const random = Math.random().toString(36).substring(2, 8)
  return `UBAQ-${timestamp}-${random}`.toUpperCase()
}

// Order Validation (for IPN callback)
export function isValidOrder(
  tranId: string,
  amount: string,
  currency: string,
  storedAmount: number,
  storedCurrency: string
): boolean {
  return (
    parseFloat(amount) === storedAmount &&
    currency === storedCurrency
  )
}

// Check if payment is configured
export function isPaymentConfigured(): boolean {
  return !!(SSLC_STORE_ID && SSLC_STORE_PASSWORD)
}

// Get payment configuration status
export function getPaymentConfigStatus() {
  return {
    configured: isPaymentConfigured(),
    sandbox: SSLC_IS_SANDBOX,
    storeId: SSLC_STORE_ID ? `${SSLC_STORE_ID.slice(0, 4)}****` : 'Not configured',
  }
}
