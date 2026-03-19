import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - List all discounts
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const activeOnly = searchParams.get('activeOnly') === 'true'

    const discounts = await db.discount.findMany({
      include: {
        products: {
          select: {
            id: true,
            name: true,
            nameEn: true,
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    // Add computed fields
    const discountsWithStatus = discounts.map(discount => {
      const now = new Date()
      const isExpired = now > discount.endDate
      const isUpcoming = now < discount.startDate
      const isCurrentlyActive = discount.isActive && !isExpired && !isUpcoming

      return {
        ...discount,
        isExpired,
        isUpcoming,
        isCurrentlyActive,
        status: isExpired ? 'expired' : isUpcoming ? 'upcoming' : discount.isActive ? 'active' : 'inactive'
      }
    })

    if (activeOnly) {
      return NextResponse.json({
        discounts: discountsWithStatus.filter(d => d.isCurrentlyActive)
      })
    }

    return NextResponse.json({ discounts: discountsWithStatus })
  } catch (error) {
    console.error('Error fetching discounts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch discounts' },
      { status: 500 }
    )
  }
}

// POST - Create new discount
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      nameEn,
      nameBn,
      type,
      value,
      code,
      minPurchase,
      maxDiscount,
      startDate,
      endDate,
      isActive,
      productIds,
    } = body

    // Validate required fields
    if (!name || !nameEn || !type || value === undefined || !startDate || !endDate) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Check if code already exists (if provided)
    if (code) {
      const existingDiscount = await db.discount.findUnique({
        where: { code: code.toUpperCase() }
      })
      if (existingDiscount) {
        return NextResponse.json(
          { error: 'Discount code already exists' },
          { status: 400 }
        )
      }
    }

    // Create discount
    const discount = await db.discount.create({
      data: {
        name,
        nameEn,
        nameBn,
        type,
        value: parseFloat(value),
        code: code?.toUpperCase() || null,
        minPurchase: minPurchase ? parseFloat(minPurchase) : null,
        maxDiscount: maxDiscount ? parseFloat(maxDiscount) : null,
        startDate: new Date(startDate),
        endDate: new Date(endDate),
        isActive: isActive ?? true,
        ...(productIds && productIds.length > 0 && {
          products: {
            connect: productIds.map((id: string) => ({ id }))
          }
        })
      },
      include: {
        products: {
          select: {
            id: true,
            name: true,
            nameEn: true,
          }
        }
      }
    })

    return NextResponse.json({ discount }, { status: 201 })
  } catch (error) {
    console.error('Error creating discount:', error)
    return NextResponse.json(
      { error: 'Failed to create discount' },
      { status: 500 }
    )
  }
}

// PUT - Update discount
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...updateData } = body

    if (!id) {
      return NextResponse.json(
        { error: 'Discount ID is required' },
        { status: 400 }
      )
    }

    // Check if discount exists
    const existingDiscount = await db.discount.findUnique({
      where: { id }
    })

    if (!existingDiscount) {
      return NextResponse.json(
        { error: 'Discount not found' },
        { status: 404 }
      )
    }

    // If code is being updated, check for duplicates
    if (updateData.code && updateData.code.toUpperCase() !== existingDiscount.code) {
      const duplicateCode = await db.discount.findUnique({
        where: { code: updateData.code.toUpperCase() }
      })
      if (duplicateCode) {
        return NextResponse.json(
          { error: 'Discount code already exists' },
          { status: 400 }
        )
      }
    }

    // Prepare update data
    const data: Record<string, unknown> = {}
    
    if (updateData.name !== undefined) data.name = updateData.name
    if (updateData.nameEn !== undefined) data.nameEn = updateData.nameEn
    if (updateData.nameBn !== undefined) data.nameBn = updateData.nameBn
    if (updateData.type !== undefined) data.type = updateData.type
    if (updateData.value !== undefined) data.value = parseFloat(updateData.value)
    if (updateData.code !== undefined) data.code = updateData.code?.toUpperCase() || null
    if (updateData.minPurchase !== undefined) data.minPurchase = updateData.minPurchase ? parseFloat(updateData.minPurchase) : null
    if (updateData.maxDiscount !== undefined) data.maxDiscount = updateData.maxDiscount ? parseFloat(updateData.maxDiscount) : null
    if (updateData.startDate !== undefined) data.startDate = new Date(updateData.startDate)
    if (updateData.endDate !== undefined) data.endDate = new Date(updateData.endDate)
    if (updateData.isActive !== undefined) data.isActive = updateData.isActive

    // Update product associations if provided
    if (updateData.productIds !== undefined) {
      data.products = {
        set: [], // Clear existing
        connect: updateData.productIds.map((pid: string) => ({ id: pid }))
      }
    }

    const discount = await db.discount.update({
      where: { id },
      data,
      include: {
        products: {
          select: {
            id: true,
            name: true,
            nameEn: true,
          }
        }
      }
    })

    return NextResponse.json({ discount })
  } catch (error) {
    console.error('Error updating discount:', error)
    return NextResponse.json(
      { error: 'Failed to update discount' },
      { status: 500 }
    )
  }
}

// DELETE - Delete discount
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'Discount ID is required' },
        { status: 400 }
      )
    }

    // Check if discount exists
    const existingDiscount = await db.discount.findUnique({
      where: { id }
    })

    if (!existingDiscount) {
      return NextResponse.json(
        { error: 'Discount not found' },
        { status: 404 }
      )
    }

    await db.discount.delete({
      where: { id }
    })

    return NextResponse.json({ success: true, message: 'Discount deleted successfully' })
  } catch (error) {
    console.error('Error deleting discount:', error)
    return NextResponse.json(
      { error: 'Failed to delete discount' },
      { status: 500 }
    )
  }
}
