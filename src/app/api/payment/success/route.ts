import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { sendOrderConfirmationEmail } from '@/lib/services/email'
import { sendOrderConfirmationSMS } from '@/lib/services/sms'

// Payment success callback
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const orderId = searchParams.get('order_id')
    const tranId = searchParams.get('tran_id')
    const amount = searchParams.get('amount')
    const bankTranId = searchParams.get('bank_tran_id')
    const valId = searchParams.get('val_id')

    if (!orderId) {
      return NextResponse.redirect(new URL('/checkout?error=invalid_order', request.url))
    }

    // Get order
    const order = await db.order.findUnique({
      where: { id: orderId },
      include: { items: { include: { product: true } } },
    })

    if (!order) {
      return NextResponse.redirect(new URL('/checkout?error=order_not_found', request.url))
    }

    // Update order status to paid
    await db.order.update({
      where: { id: orderId },
      data: {
        paymentStatus: 'paid',
        status: 'processing',
        // Store payment details
        invoiceUrl: valId || undefined,
      },
    })

    // Send confirmation email
    if (order.customerEmail) {
      await sendOrderConfirmationEmail({
        customerName: order.customerName || 'Customer',
        customerEmail: order.customerEmail,
        orderNumber: order.orderNumber,
        items: order.items.map(item => ({
          name: item.productName,
          size: item.size,
          price: item.price,
          quantity: item.quantity,
        })),
        subtotal: order.subtotal,
        discount: order.discount,
        shippingCost: order.shippingCost,
        total: order.total,
        shippingAddress: {
          name: order.customerName || 'Customer',
          phone: order.customerPhone || '',
          address: order.customerAddress || '',
          city: order.customerCity || '',
          postalCode: order.customerPostalCode || '',
        },
      })
    }

    // Send confirmation SMS
    if (order.customerPhone) {
      await sendOrderConfirmationSMS(order.customerPhone, order.orderNumber, order.total)
    }

    // Redirect to success page
    return NextResponse.redirect(new URL(`/checkout/success?order=${order.orderNumber}`, request.url))
  } catch (error) {
    console.error('Payment success callback error:', error)
    return NextResponse.redirect(new URL('/checkout?error=payment_processing_failed', request.url))
  }
}
