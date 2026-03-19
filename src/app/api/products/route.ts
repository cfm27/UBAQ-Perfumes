import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - List all products
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const fragranceType = searchParams.get('fragranceType')
    const gender = searchParams.get('gender')
    const season = searchParams.get('season')
    const isOriginal = searchParams.get('isOriginal')
    const isLuxuryBottle = searchParams.get('isLuxuryBottle')
    const tier = searchParams.get('tier')
    const search = searchParams.get('search')
    const limit = searchParams.get('limit')
    const offset = searchParams.get('offset')

    const where: Record<string, unknown> = {}

    if (category) where.categoryId = category
    if (fragranceType) where.fragranceType = fragranceType
    if (gender) where.gender = gender
    if (season) where.season = season
    if (isOriginal === 'true') where.isOriginal = true
    if (isLuxuryBottle === 'true') where.isLuxuryBottle = true
    if (tier) where.tier = tier
    if (search) {
      where.OR = [
        { name: { contains: search } },
        { nameEn: { contains: search } },
        { nameBn: { contains: search } },
        { brand: { contains: search } },
      ]
    }

    const products = await db.product.findMany({
      where,
      include: {
        category: true,
        variants: {
          orderBy: { size: 'asc' }
        },
      },
      orderBy: { createdAt: 'desc' },
      ...(limit && { take: parseInt(limit) }),
      ...(offset && { skip: parseInt(offset) }),
    })

    const total = await db.product.count({ where })

    return NextResponse.json({
      products,
      total,
      page: offset && limit ? Math.floor(parseInt(offset) / parseInt(limit)) + 1 : 1,
      totalPages: limit ? Math.ceil(total / parseInt(limit)) : 1,
    })
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}

// POST - Create new product
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      nameEn,
      nameBn,
      description,
      descriptionEn,
      descriptionBn,
      categoryId,
      brand,
      fragranceType,
      gender,
      season,
      topNotes,
      middleNotes,
      baseNotes,
      longevity,
      sillage,
      images,
      mainImage,
      isOriginal,
      isLuxuryBottle,
      tier,
      inStock,
      stockQuantity,
      variants,
    } = body

    // Generate slug
    const slug = nameEn.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')

    // Check if slug exists
    const existingProduct = await db.product.findUnique({ where: { slug } })
    const finalSlug = existingProduct ? `${slug}-${Date.now()}` : slug

    const product = await db.product.create({
      data: {
        name,
        nameEn,
        nameBn,
        slug: finalSlug,
        description,
        descriptionEn,
        descriptionBn,
        categoryId,
        brand,
        fragranceType,
        gender,
        season,
        topNotes,
        middleNotes,
        baseNotes,
        longevity,
        sillage,
        images: images || '[]',
        mainImage,
        isOriginal: isOriginal ?? false,
        isLuxuryBottle: isLuxuryBottle ?? false,
        tier: tier ?? 'middle',
        inStock: inStock ?? true,
        stockQuantity: stockQuantity ?? 0,
        ...(variants && variants.length > 0 && {
          variants: {
            create: variants.map((v: { size: number; price: number; mrp: number; sku: string; stock: number }) => ({
              size: v.size,
              price: v.price,
              mrp: v.mrp,
              sku: v.sku,
              stock: v.stock ?? 0,
            }))
          }
        })
      },
      include: {
        category: true,
        variants: true,
      }
    })

    return NextResponse.json({ product }, { status: 201 })
  } catch (error) {
    console.error('Error creating product:', error)
    return NextResponse.json(
      { error: 'Failed to create product' },
      { status: 500 }
    )
  }
}
