import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { validateSSLCommerzCallback } from '@/lib/payment/sslcommerz'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const params: Record<string, string> = {}
    
    formData.forEach((value, key) => {
      params[key] = value.toString()
    })
    
    const { tran_id, val_id, amount, status, currency_type, bank_tran_id, card_type } = params
    const orderId = request.nextUrl.searchParams.get('orderId')
    
    console.log('SSLCommerz Success Callback:', { tran_id, val_id, amount, status, orderId })
    
    if (!orderId) {
      return NextResponse.redirect(new URL('/checkout?payment=failed', request.url))
    }
    
    // Validate the callback
    if (status === 'VALID' || validateSSLCommerzCallback(params)) {
      // Update order payment status
      const order = await db.order.update({
        where: { id: orderId },
        data: {
          paymentStatus: 'paid',
          status: 'processing',
          invoiceUrl: `${request.url}?tran_id=${tran_id}&val_id=${val_id}`,
        },
      })
      
      // Redirect to success page
      return NextResponse.redirect(
        new URL(`/checkout/success?orderId=${orderId}&tranId=${tran_id}`, request.url)
      )
    }
    
    // Payment validation failed
    return NextResponse.redirect(
      new URL(`/checkout/failed?orderId=${orderId}&reason=validation_failed`, request.url)
    )
  } catch (error) {
    console.error('SSLCommerz success callback error:', error)
    return NextResponse.redirect(new URL('/checkout?payment=error', request.url))
  }
}

// Also handle GET requests for redirect
export async function GET(request: NextRequest) {
  const orderId = request.nextUrl.searchParams.get('orderId')
  const tranId = request.nextUrl.searchParams.get('tranId')
  
  return NextResponse.redirect(
    new URL(`/checkout/success?orderId=${orderId}&tranId=${tranId}`, request.url)
  )
}
