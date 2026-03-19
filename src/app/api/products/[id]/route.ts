import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - Get single product
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const product = await db.product.findUnique({
      where: { id },
      include: {
        category: true,
        variants: {
          orderBy: { size: 'asc' }
        },
        reviews: {
          include: {
            user: {
              select: { id: true, name: true }
            }
          },
          orderBy: { createdAt: 'desc' },
          take: 10,
        },
      },
    })

    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({ product })
  } catch (error) {
    console.error('Error fetching product:', error)
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    )
  }
}

// PUT - Update product
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const body = await request.json()

    const existingProduct = await db.product.findUnique({
      where: { id },
      include: { variants: true }
    })

    if (!existingProduct) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    const updateData: Record<string, unknown> = {}

    // Update basic fields
    const fieldsToUpdate = [
      'name', 'nameEn', 'nameBn', 'description', 'descriptionEn', 'descriptionBn',
      'categoryId', 'brand', 'fragranceType', 'gender', 'season',
      'topNotes', 'middleNotes', 'baseNotes', 'longevity', 'sillage',
      'images', 'mainImage', 'isOriginal', 'isLuxuryBottle', 'tier',
      'inStock', 'stockQuantity', 'rating', 'reviewCount'
    ]

    fieldsToUpdate.forEach(field => {
      if (body[field] !== undefined) {
        updateData[field] = body[field]
      }
    })

    // Update slug if nameEn changed
    if (body.nameEn && body.nameEn !== existingProduct.nameEn) {
      const slug = body.nameEn.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
      const slugExists = await db.product.findFirst({
        where: { slug, NOT: { id } }
      })
      updateData.slug = slugExists ? `${slug}-${Date.now()}` : slug
    }

    const product = await db.product.update({
      where: { id },
      data: updateData,
      include: {
        category: true,
        variants: true,
      }
    })

    return NextResponse.json({ product })
  } catch (error) {
    console.error('Error updating product:', error)
    return NextResponse.json(
      { error: 'Failed to update product' },
      { status: 500 }
    )
  }
}

// DELETE - Delete product
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const existingProduct = await db.product.findUnique({
      where: { id }
    })

    if (!existingProduct) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      )
    }

    // Delete associated variants first
    await db.productVariant.deleteMany({
      where: { productId: id }
    })

    // Delete product
    await db.product.delete({
      where: { id }
    })

    return NextResponse.json({ 
      success: true, 
      message: 'Product deleted successfully' 
    })
  } catch (error) {
    console.error('Error deleting product:', error)
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    )
  }
}
