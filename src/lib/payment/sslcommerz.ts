import crypto from 'crypto'
import { paymentConfig, SSLCommerzResponse } from './config'

interface SSLCommerzPaymentParams {
  tranId: string
  amount: number
  currency: string
  productCategory: string
  productName: string
  customerName: string
  customerEmail: string
  customerPhone: string
  customerAddress: string
  customerCity: string
  customerCountry: string
  successUrl: string
  failUrl: string
  cancelUrl: string
  ipnUrl: string
  shippingMethod?: string
  numItem?: number
}

export async function initiateSSLCommerzPayment(params: SSLCommerzPaymentParams): Promise<SSLCommerzResponse> {
  const { storeId, storePassword, baseUrl } = paymentConfig.sslcommerz
  
  const formData = new URLSearchParams()
  formData.append('store_id', storeId)
  formData.append('store_passwd', storePassword)
  formData.append('total_amount', params.amount.toString())
  formData.append('currency', params.currency)
  formData.append('tran_id', params.tranId)
  formData.append('success_url', params.successUrl)
  formData.append('fail_url', params.failUrl)
  formData.append('cancel_url', params.cancelUrl)
  formData.append('ipn_url', params.ipnUrl)
  formData.append('product_name', params.productName)
  formData.append('product_category', params.productCategory)
  formData.append('product_profile', 'general')
  formData.append('cus_name', params.customerName)
  formData.append('cus_email', params.customerEmail)
  formData.append('cus_add1', params.customerAddress)
  formData.append('cus_city', params.customerCity)
  formData.append('cus_country', params.customerCountry)
  formData.append('cus_phone', params.customerPhone)
  formData.append('shipping_method', params.shippingMethod || 'NO')
  formData.append('num_of_item', (params.numItem || 1).toString())
  
  // Enable all available payment options
  formData.append('multi_card_name', 'visamaster,amex,bkash,nagad,dbblmobilebanking,citybank,directpay')
  
  try {
    const response = await fetch(`${baseUrl}/gwprocess/v4/api.php`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: formData.toString(),
    })
    
    const data: SSLCommerzResponse = await response.json()
    return data
  } catch (error) {
    console.error('SSLCommerz initiation error:', error)
    return {
      status: 'FAILED',
      failedreason: error instanceof Error ? error.message : 'Failed to connect to SSLCommerz',
    }
  }
}

export function validateSSLCommerzCallback(params: Record<string, string>): boolean {
  const { storeId, storePassword } = paymentConfig.sslcommerz
  
  if (params.store_id !== storeId) {
    return false
  }
  
  // Verify the hash
  const verifyKey = `store_id=${params.store_id}&store_passwd=${storePassword}&tran_id=${params.tran_id}&val_id=${params.val_id}&amount=${params.amount}&card_type=${params.card_type}`
  const expectedHash = crypto.createHash('md5').update(verifyKey).digest('hex')
  
  return params.verify_sign === expectedHash || params.status === 'VALID'
}

export async function validateSSLCommerzTransaction(tranId: string, valId: string): Promise<{
  status: string
  amount: number
  currency: string
  bankTranId: string
} | null> {
  const { storeId, storePassword, baseUrl } = paymentConfig.sslcommerz
  
  try {
    const url = `${baseUrl}/validator/api/validationserverAPI.php?val_id=${valId}&store_id=${storeId}&store_passwd=${storePassword}&v=1&format=json`
    
    const response = await fetch(url)
    const data = await response.json()
    
    if (data.status === 'VALID' && data.tran_id === tranId) {
      return {
        status: data.status,
        amount: parseFloat(data.currency_amount),
        currency: data.currency_type,
        bankTranId: data.bank_tran_id,
      }
    }
    
    return null
  } catch (error) {
    console.error('SSLCommerz validation error:', error)
    return null
  }
}
