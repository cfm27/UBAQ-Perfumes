import { NextRequest, NextResponse } from 'next/server'
import { initPayment, generateTranId, isPaymentConfigured } from '@/lib/services/payment'
import { db } from '@/lib/db'

// Initialize payment session
export async function POST(request: NextRequest) {
  try {
    if (!isPaymentConfigured()) {
      return NextResponse.json({
        error: 'Payment gateway not configured. Please contact support.',
      }, { status: 503 })
    }

    const body = await request.json()
    const { orderId, customerInfo, total } = body

    if (!orderId || !customerInfo || !total) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Get order details
    const order = await db.order.findUnique({
      where: { id: orderId },
      include: { items: { include: { product: true } } },
    })

    if (!order) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 })
    }

    // Generate transaction ID
    const tranId = generateTranId()

    // Update order with transaction ID
    await db.order.update({
      where: { id: orderId },
      data: {
        paymentMethod: 'sslcommerz',
        // Store transaction ID temporarily (we'll add a field for this)
      },
    })

    // Build success/fail/cancel URLs
    const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'
    const successUrl = `${baseUrl}/api/payment/success`
    const failUrl = `${baseUrl}/api/payment/fail`
    const cancelUrl = `${baseUrl}/api/payment/cancel`

    // Initialize payment
    const paymentParams = {
      totalAmount: total,
      currency: 'BDT',
      tranId: tranId,
      successUrl: `${successUrl}?order_id=${orderId}&tran_id=${tranId}`,
      failUrl: `${failUrl}?order_id=${orderId}&tran_id=${tranId}`,
      cancelUrl: `${cancelUrl}?order_id=${orderId}&tran_id=${tranId}`,
      cusName: customerInfo.name || order.customerName || 'Customer',
      cusEmail: customerInfo.email || order.customerEmail || 'customer@example.com',
      cusPhone: customerInfo.phone || order.customerPhone || '01700000000',
      cusAdd1: customerInfo.address || order.customerAddress || 'Address',
      cusCity: customerInfo.city || order.customerCity || 'Dhaka',
      cusCountry: 'Bangladesh',
      shippingMethod: 'Courier',
      productName: 'UBAQ Fragrance Products',
      productCategory: 'Fragrance',
      productProfile: 'general',
    }

    const result = await initPayment(paymentParams)

    if (result.status === 'SUCCESS' && result.GatewayPageURL) {
      return NextResponse.json({
        success: true,
        paymentUrl: result.GatewayPageURL,
        tranId: tranId,
      })
    } else {
      return NextResponse.json({
        error: result.failedreason || 'Failed to initialize payment',
      }, { status: 400 })
    }
  } catch (error) {
    console.error('Payment init error:', error)
    return NextResponse.json({ error: 'Failed to initialize payment' }, { status: 500 })
  }
}

// Get payment configuration status
export async function GET() {
  const configured = isPaymentConfigured()
  return NextResponse.json({
    configured,
    message: configured 
      ? 'SSLCommerz payment gateway is ready'
      : 'Payment gateway not configured. Add SSL_COMMERZ_STORE_ID and SSL_COMMERZ_STORE_PASSWORD to .env',
  })
}
