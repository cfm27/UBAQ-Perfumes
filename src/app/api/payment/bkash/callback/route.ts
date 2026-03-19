import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { executeBkashPayment, queryBkashPayment } from '@/lib/payment/bkash'

export async function GET(request: NextRequest) {
  try {
    const paymentId = request.nextUrl.searchParams.get('paymentID')
    const status = request.nextUrl.searchParams.get('status')
    const orderId = request.nextUrl.searchParams.get('orderId')
    
    console.log('bKash Callback:', { paymentId, status, orderId })
    
    if (!orderId) {
      return NextResponse.redirect(new URL('/checkout?payment=error', request.url))
    }
    
    if (status === 'success' && paymentId) {
      try {
        // Execute the payment
        const result = await executeBkashPayment(paymentId)
        
        if (result.transactionStatus === 'Completed') {
          // Payment successful
          await db.order.update({
            where: { id: orderId },
            data: {
              paymentStatus: 'paid',
              status: 'processing',
              invoiceUrl: `bkash-${result.trxID}`,
            },
          })
          
          return NextResponse.redirect(
            new URL(`/checkout/success?orderId=${orderId}&tranId=${result.trxID}`, request.url)
          )
        } else {
          // Payment not completed
          await db.order.update({
            where: { id: orderId },
            data: { paymentStatus: 'failed' },
          })
          
          return NextResponse.redirect(
            new URL(`/checkout/failed?orderId=${orderId}&reason=Payment not completed`, request.url)
          )
        }
      } catch (execError) {
        console.error('bKash execution error:', execError)
        
        // Try to query payment status
        try {
          const queryResult = await queryBkashPayment(paymentId)
          if (queryResult.transactionStatus === 'Completed') {
            await db.order.update({
              where: { id: orderId },
              data: {
                paymentStatus: 'paid',
                status: 'processing',
              },
            })
            
            return NextResponse.redirect(
              new URL(`/checkout/success?orderId=${orderId}`, request.url)
            )
          }
        } catch {
          // Ignore query errors
        }
        
        return NextResponse.redirect(
          new URL(`/checkout/failed?orderId=${orderId}&reason=Execution failed`, request.url)
        )
      }
    }
    
    // Payment cancelled or failed
    await db.order.update({
      where: { id: orderId },
      data: { paymentStatus: status === 'cancel' ? 'pending' : 'failed' },
    })
    
    return NextResponse.redirect(
      new URL(`/checkout?payment=${status}&orderId=${orderId}`, request.url)
    )
  } catch (error) {
    console.error('bKash callback error:', error)
    return NextResponse.redirect(new URL('/checkout?payment=error', request.url))
  }
}
