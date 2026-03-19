// Payment Gateway Configuration

export const paymentConfig = {
  // SSLCommerz Configuration
  sslcommerz: {
    storeId: process.env.SSLCOMMERZ_STORE_ID || 'your_store_id',
    storePassword: process.env.SSLCOMMERZ_STORE_PASSWORD || 'your_store_password',
    isLive: process.env.SSLCOMMERZ_IS_LIVE === 'true',
    baseUrl: process.env.SSLCOMMERZ_IS_LIVE === 'true' 
      ? 'https://securepay.sslcommerz.com'
      : 'https://sandbox.sslcommerz.com',
  },
  
  // bKash Configuration
  bkash: {
    username: process.env.BKASH_USERNAME || '',
    password: process.env.BKASH_PASSWORD || '',
    appKey: process.env.BKASH_APP_KEY || '',
    appSecret: process.env.BKASH_APP_SECRET || '',
    isLive: process.env.BKASH_IS_LIVE === 'true',
    baseUrl: process.env.BKASH_IS_LIVE === 'true'
      ? 'https://checkout.pay.bka.sh/v1.2.0-beta'
      : 'https://checkout.sandbox.bka.sh/v1.2.0-beta',
  },
  
  // Nagad Configuration
  nagad: {
    merchantId: process.env.NAGAD_MERCHANT_ID || '',
    merchantNumber: process.env.NAGAD_MERCHANT_NUMBER || '',
    publicKey: process.env.NAGAD_PUBLIC_KEY || '',
    privateKey: process.env.NAGAD_PRIVATE_KEY || '',
    isLive: process.env.NAGAD_IS_LIVE === 'true',
    baseUrl: process.env.NAGAD_IS_LIVE === 'true'
      ? 'https://api.mynagad.com/api/dfs/check-out'
      : 'https://sandbox.mynagad.com:10080/remote-payment-gateway-1.0/api/dfs/check-out',
  },
  
  // App URLs
  appUrl: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
}

export type PaymentMethod = 'cod' | 'sslcommerz' | 'bkash' | 'nagad' | 'stripe'

export interface PaymentDetails {
  method: PaymentMethod
  transactionId?: string
  paymentUrl?: string
  status: 'pending' | 'processing' | 'paid' | 'failed' | 'cancelled'
  amount: number
  currency: string
}

export interface SSLCommerzResponse {
  status: 'SUCCESS' | 'FAILED'
  failedreason?: string
  sessionkey?: string
  GatewayPageURL?: string
  storeBanner?: string
  storeLogo?: string
  desc?: string
}

export interface BkashTokenResponse {
  id_token: string
  token_type: string
  expires_in: number
  refresh_token: string
}

export interface BkashPaymentResponse {
  paymentID: string
  createTime: string
  orgLogo: string
  orgLogoExp: string
  merchantShortInfo: string
  website: string
  status: string
  transactionStatus: string
  amount: string
  currency: string
  intent: string
  merchantInvoiceNumber: string
  bKashCharge: string
  discountAmount: string
  disbursableAmount: string
  paymentExecuteTime: string
  paymentURL: string
  callBackURL: string
  errorMessage?: string
  errorCode?: string
}
