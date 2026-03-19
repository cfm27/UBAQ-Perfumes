// Email Configuration using Resend

export const emailConfig = {
  // Resend API Configuration
  resend: {
    apiKey: process.env.RESEND_API_KEY || '',
    fromEmail: process.env.EMAIL_FROM || 'noreply@ubaq.com',
    fromName: process.env.EMAIL_FROM_NAME || 'UBAQ Fragrance',
  },
  
  // Admin notification email
  adminEmail: process.env.ADMIN_EMAIL || 'admin@ubaq.com',
  
  // App URLs
  appUrl: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
}

export interface EmailOptions {
  to: string | string[]
  subject: string
  html: string
  text?: string
  replyTo?: string
}

export interface OrderEmailData {
  orderNumber: string
  customerName: string
  customerEmail: string
  customerPhone: string
  customerAddress: string
  customerCity: string
  items: Array<{
    productName: string
    size: number
    quantity: number
    price: number
    total: number
  }>
  subtotal: number
  discount: number
  shippingCost: number
  total: number
  paymentMethod: string
  paymentStatus: string
  orderDate: string
}

export interface WelcomeEmailData {
  name: string
  email: string
}

export interface OrderStatusUpdateData {
  orderNumber: string
  customerName: string
  customerEmail: string
  status: string
  trackingNumber?: string
  estimatedDelivery?: string
}
