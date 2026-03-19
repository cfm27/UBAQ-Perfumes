import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const params: Record<string, string> = {}
    
    formData.forEach((value, key) => {
      params[key] = value.toString()
    })
    
    const { tran_id, error, failedreason } = params
    const orderId = request.nextUrl.searchParams.get('orderId')
    
    console.log('SSLCommerz Fail Callback:', { tran_id, error, failedreason, orderId })
    
    if (orderId) {
      await db.order.update({
        where: { id: orderId },
        data: {
          paymentStatus: 'failed',
        },
      })
    }
    
    return NextResponse.redirect(
      new URL(`/checkout/failed?orderId=${orderId}&reason=${encodeURIComponent(failedreason || 'Payment failed')}`, request.url)
    )
  } catch (error) {
    console.error('SSLCommerz fail callback error:', error)
    return NextResponse.redirect(new URL('/checkout?payment=failed', request.url))
  }
}

export async function GET(request: NextRequest) {
  const orderId = request.nextUrl.searchParams.get('orderId')
  const reason = request.nextUrl.searchParams.get('reason')
  
  return NextResponse.redirect(
    new URL(`/checkout/failed?orderId=${orderId}&reason=${reason}`, request.url)
  )
}
