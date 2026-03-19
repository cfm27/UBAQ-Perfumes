import { NextResponse } from 'next/server'
import { isPaymentConfigured, getPaymentConfigStatus } from '@/lib/services/payment'
import { isEmailConfigured, getEmailConfigStatus } from '@/lib/services/email'
import { isSMSConfigured, getSMSConfigStatus } from '@/lib/services/sms'

// Get configuration status for all services
export async function GET() {
  return NextResponse.json({
    payment: getPaymentConfigStatus(),
    email: getEmailConfigStatus(),
    sms: getSMSConfigStatus(),
  })
}
