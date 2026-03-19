import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const { code, subtotal } = await request.json()

    if (!code) {
      return NextResponse.json(
        { error: 'Discount code is required' },
        { status: 400 }
      )
    }

    // Find the discount by code
    const discount = await db.discount.findUnique({
      where: { code: code.toUpperCase() },
      include: {
        products: {
          select: { id: true }
        }
      }
    })

    if (!discount) {
      return NextResponse.json(
        { error: 'Invalid discount code' },
        { status: 404 }
      )
    }

    // Check if discount is active
    if (!discount.isActive) {
      return NextResponse.json(
        { error: 'This discount code is no longer active' },
        { status: 400 }
      )
    }

    // Check if discount is within valid date range
    const now = new Date()
    if (now < discount.startDate || now > discount.endDate) {
      return NextResponse.json(
        { error: 'This discount code has expired' },
        { status: 400 }
      )
    }

    // Check minimum purchase requirement
    if (discount.minPurchase && subtotal < discount.minPurchase) {
      return NextResponse.json(
        { error: `Minimum purchase of ৳${discount.minPurchase} required` },
        { status: 400 }
      )
    }

    // Calculate discount amount
    let discountAmount = 0

    if (discount.type === 'percentage') {
      discountAmount = (subtotal * discount.value) / 100
      if (discount.maxDiscount) {
        discountAmount = Math.min(discountAmount, discount.maxDiscount)
      }
    } else if (discount.type === 'fixed') {
      discountAmount = Math.min(discount.value, subtotal)
    } else if (discount.type === 'bogo') {
      // BOGO is handled differently - return the discount info
      discountAmount = 0
    }

    return NextResponse.json({
      success: true,
      discount: {
        id: discount.id,
        name: discount.name,
        nameEn: discount.nameEn,
        nameBn: discount.nameBn,
        type: discount.type,
        value: discount.value,
        code: discount.code,
        minPurchase: discount.minPurchase,
        maxDiscount: discount.maxDiscount,
        startDate: discount.startDate.toISOString(),
        endDate: discount.endDate.toISOString(),
        isActive: discount.isActive,
        productIds: discount.products.map(p => p.id),
      },
      discountAmount,
    })
  } catch (error) {
    console.error('Discount validation error:', error)
    return NextResponse.json(
      { error: 'Failed to validate discount code' },
      { status: 500 }
    )
  }
}
