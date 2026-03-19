import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// Payment failed callback
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const orderId = searchParams.get('order_id')
    const tranId = searchParams.get('tran_id')
    const error = searchParams.get('error')

    if (!orderId) {
      return NextResponse.redirect(new URL('/checkout?error=invalid_order', request.url))
    }

    // Update order payment status
    await db.order.update({
      where: { id: orderId },
      data: {
        paymentStatus: 'failed',
      },
    })

    // Redirect to checkout with error
    return NextResponse.redirect(new URL(`/checkout?error=payment_failed&order=${orderId}`, request.url))
  } catch (error) {
    console.error('Payment fail callback error:', error)
    return NextResponse.redirect(new URL('/checkout?error=payment_failed', request.url))
  }
}
