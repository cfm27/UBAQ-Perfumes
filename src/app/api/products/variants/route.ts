import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - Get variants for a product
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const productId = searchParams.get('productId')
    const variantId = searchParams.get('id')

    // Get single variant by ID
    if (variantId) {
      const variant = await db.productVariant.findUnique({
        where: { id: variantId },
        include: {
          product: {
            select: {
              id: true,
              name: true,
              nameEn: true,
              slug: true,
            }
          }
        }
      })

      if (!variant) {
        return NextResponse.json(
          { error: 'Variant not found' },
          { status: 404 }
        )
      }

      return NextResponse.json({ variant })
    }

    // Get all variants for a product
    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID or variant ID is required' },
        { status: 400 }
      )
    }

    const variants = await db.productVariant.findMany({
      where: { productId },
      orderBy: {
        size: 'asc'
      }
    })

    return NextResponse.json({ variants })
  } catch (error) {
    console.error('Error fetching variants:', error)
    return NextResponse.json(
      { error: 'Failed to fetch variants' },
      { status: 500 }
    )
  }
}

// POST - Create new variant
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { productId, size, price, mrp, sku, stock } = body

    // Validate required fields
    if (!productId || !size || price === undefined || mrp === undefined || !sku) {
      return NextResponse.json(
        { error: 'Missing required fields: productId, size, price, mrp, sku' },
        { status: 400 }
      )
    }

    // Check if product exists
    const product = await db.product.findUnique({
      where: { id: productId }
    })

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    // Check if variant with same size already exists for this product
    const existingVariant = await db.productVariant.findUnique({
      where: {
        productId_size: {
          productId,
          size: parseInt(size)
        }
      }
    })

    if (existingVariant) {
      return NextResponse.json(
        { error: 'Variant with this size already exists for this product' },
        { status: 400 }
      )
    }

    // Check if SKU already exists
    const existingSku = await db.productVariant.findUnique({
      where: { sku }
    })

    if (existingSku) {
      return NextResponse.json(
        { error: 'Variant with this SKU already exists' },
        { status: 400 }
      )
    }

    // Create variant
    const variant = await db.productVariant.create({
      data: {
        productId,
        size: parseInt(size),
        price: parseFloat(String(price)),
        mrp: parseFloat(String(mrp)),
        sku,
        stock: stock ? parseInt(stock) : 0,
      },
      include: {
        product: {
          select: {
            id: true,
            name: true,
            nameEn: true,
          }
        }
      }
    })

    return NextResponse.json({ variant }, { status: 201 })
  } catch (error) {
    console.error('Error creating variant:', error)
    return NextResponse.json(
      { error: 'Failed to create variant' },
      { status: 500 }
    )
  }
}

// PUT - Update variant
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { id, ...updateData } = body

    if (!id) {
      return NextResponse.json(
        { error: 'Variant ID is required' },
        { status: 400 }
      )
    }

    // Check if variant exists
    const existingVariant = await db.productVariant.findUnique({
      where: { id }
    })

    if (!existingVariant) {
      return NextResponse.json(
        { error: 'Variant not found' },
        { status: 404 }
      )
    }

    // If SKU is being updated, check for duplicates
    if (updateData.sku && updateData.sku !== existingVariant.sku) {
      const duplicateSku = await db.productVariant.findUnique({
        where: { sku: updateData.sku }
      })
      if (duplicateSku) {
        return NextResponse.json(
          { error: 'Variant with this SKU already exists' },
          { status: 400 }
        )
      }
    }

    // If size is being updated, check for duplicates within the same product
    if (updateData.size && parseInt(updateData.size) !== existingVariant.size) {
      const duplicateSize = await db.productVariant.findUnique({
        where: {
          productId_size: {
            productId: existingVariant.productId,
            size: parseInt(updateData.size)
          }
        }
      })
      if (duplicateSize) {
        return NextResponse.json(
          { error: 'Variant with this size already exists for this product' },
          { status: 400 }
        )
      }
    }

    // Prepare update data
    const data: Record<string, unknown> = {}

    if (updateData.size !== undefined) data.size = parseInt(updateData.size)
    if (updateData.price !== undefined) data.price = parseFloat(String(updateData.price))
    if (updateData.mrp !== undefined) data.mrp = parseFloat(String(updateData.mrp))
    if (updateData.sku !== undefined) data.sku = updateData.sku
    if (updateData.stock !== undefined) data.stock = parseInt(updateData.stock)

    const variant = await db.productVariant.update({
      where: { id },
      data,
      include: {
        product: {
          select: {
            id: true,
            name: true,
            nameEn: true,
          }
        }
      }
    })

    return NextResponse.json({ variant })
  } catch (error) {
    console.error('Error updating variant:', error)
    return NextResponse.json(
      { error: 'Failed to update variant' },
      { status: 500 }
    )
  }
}

// DELETE - Delete variant
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json(
        { error: 'Variant ID is required' },
        { status: 400 }
      )
    }

    // Check if variant exists
    const existingVariant = await db.productVariant.findUnique({
      where: { id }
    })

    if (!existingVariant) {
      return NextResponse.json(
        { error: 'Variant not found' },
        { status: 404 }
      )
    }

    // Check if variant is in any cart or order
    const cartItems = await db.cart.count({
      where: { variantId: id }
    })

    if (cartItems > 0) {
      return NextResponse.json(
        { error: 'Cannot delete variant that is in shopping carts' },
        { status: 400 }
      )
    }

    await db.productVariant.delete({
      where: { id }
    })

    return NextResponse.json({ success: true, message: 'Variant deleted successfully' })
  } catch (error) {
    console.error('Error deleting variant:', error)
    return NextResponse.json(
      { error: 'Failed to delete variant' },
      { status: 500 }
    )
  }
}
