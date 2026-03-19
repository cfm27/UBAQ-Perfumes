import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const params: Record<string, string> = {}
    
    formData.forEach((value, key) => {
      params[key] = value.toString()
    })
    
    const { tran_id } = params
    const orderId = request.nextUrl.searchParams.get('orderId')
    
    console.log('SSLCommerz Cancel Callback:', { tran_id, orderId })
    
    if (orderId) {
      await db.order.update({
        where: { id: orderId },
        data: {
          paymentStatus: 'pending',
        },
      })
    }
    
    return NextResponse.redirect(
      new URL(`/checkout?payment=cancelled&orderId=${orderId}`, request.url)
    )
  } catch (error) {
    console.error('SSLCommerz cancel callback error:', error)
    return NextResponse.redirect(new URL('/checkout', request.url))
  }
}

export async function GET(request: NextRequest) {
  const orderId = request.nextUrl.searchParams.get('orderId')
  
  return NextResponse.redirect(
    new URL(`/checkout?payment=cancelled&orderId=${orderId}`, request.url)
  )
}
