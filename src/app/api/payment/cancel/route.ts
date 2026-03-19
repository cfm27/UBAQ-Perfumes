import { NextRequest, NextResponse } from 'next/server'

// Payment cancelled callback
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const orderId = searchParams.get('order_id')

    // Redirect to checkout with cancel message
    return NextResponse.redirect(new URL(`/checkout?cancelled=true&order=${orderId || ''}`, request.url))
  } catch (error) {
    console.error('Payment cancel callback error:', error)
    return NextResponse.redirect(new URL('/checkout', request.url))
  }
}
