import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)
const EMAIL_FROM = process.env.EMAIL_FROM || 'noreply@ubaqfragrance.com'

interface EmailParams {
  to: string | string[]
  subject: string
  html: string
  text?: string
}

interface OrderEmailParams {
  customerName: string
  customerEmail: string
  orderNumber: string
  items: Array<{
    name: string
    size: number
    price: number
    quantity: number
  }>
  subtotal: number
  discount: number
  shippingCost: number
  total: number
  shippingAddress: {
    name: string
    phone: string
    address: string
    city: string
    postalCode?: string
  }
  paymentMethod?: string
}

// Send email using Resend
export async function sendEmail(params: EmailParams): Promise<{ success: boolean; error?: string }> {
  try {
    const { data, error } = await resend.emails.send({
      from: EMAIL_FROM,
      to: Array.isArray(params.to) ? params.to : [params.to],
      subject: params.subject,
      html: params.html,
      text: params.text,
    })

    if (error) {
      console.error('Email send error:', error)
      return { success: false, error: error.message }
    }

    return { success: true }
  } catch (error) {
    console.error('Email send error:', error)
    return { success: false, error: 'Failed to send email' }
  }
}

// Order confirmation email template
function getOrderConfirmationHTML(params: OrderEmailParams): string {
  const itemsHTML = params.items
    .map(
      (item) => `
        <tr style="border-bottom: 1px solid #eee;">
          <td style="padding: 12px 0;">${item.name} (${item.size}ml)</td>
          <td style="padding: 12px 0; text-align: center;">${item.quantity}</td>
          <td style="padding: 12px 0; text-align: right;">৳${item.price.toLocaleString()}</td>
          <td style="padding: 12px 0; text-align: right;">৳${(item.price * item.quantity).toLocaleString()}</td>
        </tr>
      `
    )
    .join('')

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Order Confirmation - UBAQ Fragrance</title>
    </head>
    <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
      <div style="background-color: #ffffff; border-radius: 12px; padding: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
        <!-- Header -->
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #be123c; font-size: 28px; margin: 0;">UBAQ Fragrance</h1>
          <p style="color: #666; margin-top: 5px;">আপনার সুগন্ধি, আপনার পরিচয়</p>
        </div>

        <!-- Greeting -->
        <div style="margin-bottom: 30px;">
          <h2 style="color: #333; font-size: 20px;">প্রিয় ${params.customerName},</h2>
          <p style="color: #666; line-height: 1.6;">
            আপনার অর্ডার সফলভাবে গৃহীত হয়েছে। আমরা আপনার অর্ডার প্রসেস করছি এবং শীঘ্রই আপনার সুগন্ধি পৌঁছে দেব।
          </p>
        </div>

        <!-- Order Details -->
        <div style="background-color: #f9f9f9; border-radius: 8px; padding: 20px; margin-bottom: 25px;">
          <h3 style="color: #333; margin-top: 0; margin-bottom: 15px;">অর্ডার বিবরণী</h3>
          <p style="color: #666; margin-bottom: 5px;"><strong>অর্ডার নম্বর:</strong> ${params.orderNumber}</p>
          <p style="color: #666; margin-bottom: 0;"><strong>অর্ডারের তারিখ:</strong> ${new Date().toLocaleDateString('bn-BD', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>

        <!-- Items Table -->
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 25px;">
          <thead>
            <tr style="background-color: #be123c; color: white;">
              <th style="padding: 12px; text-align: left; border-radius: 8px 0 0 0;">পণ্য</th>
              <th style="padding: 12px; text-align: center;">পরিমাণ</th>
              <th style="padding: 12px; text-align: right;">মূল্য</th>
              <th style="padding: 12px; text-align: right; border-radius: 0 8px 0 0;">মোট</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHTML}
          </tbody>
        </table>

        <!-- Summary -->
        <div style="background-color: #f9f9f9; border-radius: 8px; padding: 20px; margin-bottom: 25px;">
          <table style="width: 100%;">
            <tr>
              <td style="padding: 8px 0; color: #666;">সাবটোটাল:</td>
              <td style="padding: 8px 0; text-align: right; color: #333;">৳${params.subtotal.toLocaleString()}</td>
            </tr>
            ${params.discount > 0 ? `
            <tr>
              <td style="padding: 8px 0; color: #666;">ছাড়:</td>
              <td style="padding: 8px 0; text-align: right; color: #16a34a;">-৳${params.discount.toLocaleString()}</td>
            </tr>
            ` : ''}
            <tr>
              <td style="padding: 8px 0; color: #666;">ডেলিভারি চার্জ:</td>
              <td style="padding: 8px 0; text-align: right; color: #333;">৳${params.shippingCost.toLocaleString()}</td>
            </tr>
            <tr style="border-top: 2px solid #be123c;">
              <td style="padding: 12px 0; color: #333; font-weight: bold; font-size: 18px;">সর্বমোট:</td>
              <td style="padding: 12px 0; text-align: right; color: #be123c; font-weight: bold; font-size: 18px;">৳${params.total.toLocaleString()}</td>
            </tr>
          </table>
        </div>

        <!-- Shipping Address -->
        <div style="background-color: #f9f9f9; border-radius: 8px; padding: 20px; margin-bottom: 25px;">
          <h3 style="color: #333; margin-top: 0; margin-bottom: 15px;">ডেলিভারি ঠিকানা</h3>
          <p style="color: #666; margin: 5px 0;"><strong>${params.shippingAddress.name}</strong></p>
          <p style="color: #666; margin: 5px 0;">${params.shippingAddress.address}</p>
          <p style="color: #666; margin: 5px 0;">${params.shippingAddress.city}${params.shippingAddress.postalCode ? `, ${params.shippingAddress.postalCode}` : ''}</p>
          <p style="color: #666; margin: 5px 0;">ফোন: ${params.shippingAddress.phone}</p>
        </div>

        <!-- Footer -->
        <div style="text-align: center; padding-top: 20px; border-top: 1px solid #eee;">
          <p style="color: #999; font-size: 12px; margin: 0;">
            এই ইমেইল স্বয়ংক্রিয়ভাবে প্রেরণ করা হয়েছে। অনুগ্রহ করে উত্তর দেবেন না।
          </p>
          <p style="color: #999; font-size: 12px; margin: 10px 0 0 0;">
            © ${new Date().getFullYear()} UBAQ Fragrance. সর্বস্বত্ব সংরক্ষিত।
          </p>
        </div>
      </div>
    </body>
    </html>
  `
}

// Send order confirmation email
export async function sendOrderConfirmationEmail(params: OrderEmailParams): Promise<{ success: boolean; error?: string }> {
  const html = getOrderConfirmationHTML(params)
  
  return sendEmail({
    to: params.customerEmail,
    subject: `অর্ডার নিশ্চিতকরণ - ${params.orderNumber} | UBAQ Fragrance`,
    html,
    text: `Order Confirmation - ${params.orderNumber}\n\nThank you for your order!\n\nOrder Number: ${params.orderNumber}\nTotal: ৳${params.total}\n\nWe will deliver your order soon.`,
  })
}

// Order status update email template
function getOrderStatusHTML(customerName: string, orderNumber: string, status: string, message: string): string {
  const statusColors: Record<string, string> = {
    processing: '#f59e0b',
    shipped: '#3b82f6',
    delivered: '#16a34a',
    cancelled: '#ef4444',
  }

  const statusColor = statusColors[status] || '#666'
  const statusText: Record<string, string> = {
    processing: 'প্রসেসিং',
    shipped: 'শিপড',
    delivered: 'ডেলিভারড',
    cancelled: 'বাতিল',
  }

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>Order Status Update - UBAQ Fragrance</title>
    </head>
    <body style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
      <div style="background-color: #ffffff; border-radius: 12px; padding: 30px; box-shadow: 0 2px 10px rgba(0,0,0,0.05);">
        <div style="text-align: center; margin-bottom: 30px;">
          <h1 style="color: #be123c; font-size: 28px; margin: 0;">UBAQ Fragrance</h1>
        </div>
        
        <h2 style="color: #333;">প্রিয় ${customerName},</h2>
        <p style="color: #666; line-height: 1.6;">আপনার অর্ডারের স্ট্যাটাস আপডেট হয়েছে।</p>
        
        <div style="background-color: #f9f9f9; border-radius: 8px; padding: 20px; margin: 20px 0; text-align: center;">
          <p style="color: #666; margin-bottom: 10px;">অর্ডার নম্বর: <strong>${orderNumber}</strong></p>
          <div style="background-color: ${statusColor}; color: white; padding: 10px 20px; border-radius: 20px; display: inline-block; font-weight: bold;">
            ${statusText[status] || status}
          </div>
          <p style="color: #666; margin-top: 15px;">${message}</p>
        </div>
        
        <p style="color: #666;">যেকোনো প্রশ্নে আমাদের সাথে যোগাযোগ করুন।</p>
        
        <div style="text-align: center; padding-top: 20px; border-top: 1px solid #eee;">
          <p style="color: #999; font-size: 12px;">© ${new Date().getFullYear()} UBAQ Fragrance</p>
        </div>
      </div>
    </body>
    </html>
  `
}

// Send order status update email
export async function sendOrderStatusEmail(
  customerName: string,
  customerEmail: string,
  orderNumber: string,
  status: string,
  message: string
): Promise<{ success: boolean; error?: string }> {
  const html = getOrderStatusHTML(customerName, orderNumber, status, message)
  
  return sendEmail({
    to: customerEmail,
    subject: `অর্ডার আপডেট - ${orderNumber} | UBAQ Fragrance`,
    html,
  })
}

// Check if email is configured
export function isEmailConfigured(): boolean {
  return !!process.env.RESEND_API_KEY
}

// Get email configuration status
export function getEmailConfigStatus() {
  return {
    configured: isEmailConfigured(),
    from: EMAIL_FROM,
  }
}
