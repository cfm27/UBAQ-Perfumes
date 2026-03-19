import { db } from '@/lib/db'
import bcrypt from 'bcryptjs'

async function main() {
  console.log('🌱 Seeding database...')

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10)
  
  const admin = await db.user.upsert({
    where: { email: 'admin@ubaq.com' },
    update: {},
    create: {
      email: 'admin@ubaq.com',
      name: 'UBAQ Admin',
      password: hashedPassword,
      role: 'super_admin',
      emailVerified: true,
    },
  })

  console.log('✅ Created admin user:', admin.email)

  // Create some sample products
  const categories = await Promise.all([
    db.category.upsert({
      where: { slug: 'woody' },
      update: {},
      create: {
        name: 'Woody',
        nameEn: 'Woody',
        nameBn: 'উডি',
        slug: 'woody',
      },
    }),
    db.category.upsert({
      where: { slug: 'floral' },
      update: {},
      create: {
        name: 'Floral',
        nameEn: 'Floral',
        nameBn: 'ফ্লোরাল',
        slug: 'floral',
      },
    }),
    db.category.upsert({
      where: { slug: 'citrus' },
      update: {},
      create: {
        name: 'Citrus',
        nameEn: 'Citrus',
        nameBn: 'সিট্রাস',
        slug: 'citrus',
      },
    }),
    db.category.upsert({
      where: { slug: 'cool' },
      update: {},
      create: {
        name: 'Cool',
        nameEn: 'Cool',
        nameBn: 'কুল',
        slug: 'cool',
      },
    }),
  ])

  console.log('✅ Created categories:', categories.length)

  // Create sample products
  const products = [
    {
      name: 'Oud Arabian Nights',
      nameEn: 'Oud Arabian Nights',
      nameBn: 'উদ আরবিয়ান নাইটস',
      slug: 'oud-arabian-nights',
      description: 'A rich, woody fragrance with warm amber notes',
      descriptionEn: 'A rich, woody fragrance with warm amber notes',
      descriptionBn: 'উষ্ণ অ্যাম্বার নোট সহ একটি সমৃদ্ধ, কাঠের সুগন্ধি',
      categoryId: categories[0].id,
      brand: 'UBAQ Originals',
      fragranceType: 'Woody',
      gender: 'Men',
      season: 'Winter',
      topNotes: 'Oud, Saffron',
      middleNotes: 'Rose, Amber',
      baseNotes: 'Musk, Sandalwood',
      longevity: '7+ hours',
      sillage: 'Strong',
      isOriginal: true,
      isLuxuryBottle: true,
      tier: 'top',
      inStock: true,
      stockQuantity: 45,
      rating: 4.8,
      reviewCount: 156,
      images: JSON.stringify(['/products/oud-arabian-nights.png']),
      mainImage: '/products/oud-arabian-nights.png',
      variants: {
        create: [
          { size: 30, price: 1200, mrp: 1500, sku: 'OAN-30', stock: 15 },
          { size: 50, price: 1800, mrp: 2200, sku: 'OAN-50', stock: 20 },
          { size: 100, price: 3200, mrp: 4000, sku: 'OAN-100', stock: 10 },
        ]
      }
    },
    {
      name: 'Rose Petals',
      nameEn: 'Rose Petals',
      nameBn: 'রোজ পেটালস',
      slug: 'rose-petals',
      description: 'Delicate rose fragrance with fresh floral notes',
      descriptionEn: 'Delicate rose fragrance with fresh floral notes',
      descriptionBn: 'তাজা ফুলের নোট সহ সূক্ষ্ম গোলাপ সুগন্ধি',
      categoryId: categories[1].id,
      brand: 'UBAQ',
      fragranceType: 'Floral',
      gender: 'Women',
      season: 'Summer',
      topNotes: 'Rose, Peony',
      middleNotes: 'Jasmine, Lily',
      baseNotes: 'Musk, Cedar',
      longevity: '5-6 hours',
      sillage: 'Moderate',
      isOriginal: false,
      isLuxuryBottle: false,
      tier: 'middle',
      inStock: true,
      stockQuantity: 78,
      rating: 4.5,
      reviewCount: 89,
      images: JSON.stringify(['/products/rose-petals.png']),
      mainImage: '/products/rose-petals.png',
      variants: {
        create: [
          { size: 30, price: 800, mrp: 1000, sku: 'RP-30', stock: 30 },
          { size: 50, price: 1200, mrp: 1500, sku: 'RP-50', stock: 28 },
          { size: 100, price: 2000, mrp: 2500, sku: 'RP-100', stock: 20 },
        ]
      }
    },
    {
      name: 'Ocean Breeze',
      nameEn: 'Ocean Breeze',
      nameBn: 'ওশান ব্রিজ',
      slug: 'ocean-breeze',
      description: 'Fresh aquatic fragrance with cool citrus notes',
      descriptionEn: 'Fresh aquatic fragrance with cool citrus notes',
      descriptionBn: 'শীতল সিট্রাস নোট সহ তাজা জলীয় সুগন্ধি',
      categoryId: categories[3].id,
      brand: 'UBAQ',
      fragranceType: 'Cool',
      gender: 'Unisex',
      season: 'Summer',
      topNotes: 'Sea Salt, Bergamot',
      middleNotes: 'Water Lily, Jasmine',
      baseNotes: 'Musk, Amber',
      longevity: '5-6 hours',
      sillage: 'Moderate',
      isOriginal: false,
      isLuxuryBottle: false,
      tier: 'middle',
      inStock: true,
      stockQuantity: 92,
      rating: 4.6,
      reviewCount: 124,
      images: JSON.stringify(['/products/ocean-breeze.png']),
      mainImage: '/products/ocean-breeze.png',
      variants: {
        create: [
          { size: 30, price: 900, mrp: 1100, sku: 'OB-30', stock: 35 },
          { size: 50, price: 1400, mrp: 1700, sku: 'OB-50', stock: 32 },
          { size: 100, price: 2400, mrp: 3000, sku: 'OB-100', stock: 25 },
        ]
      }
    },
    {
      name: 'Mystic Woods',
      nameEn: 'Mystic Woods',
      nameBn: 'মিস্টিক উডস',
      slug: 'mystic-woods',
      description: 'Deep woody fragrance with mysterious undertones',
      descriptionEn: 'Deep woody fragrance with mysterious undertones',
      descriptionBn: 'রহস্যময় আভা সহ গভীর কাঠের সুগন্ধি',
      categoryId: categories[0].id,
      brand: 'UBAQ',
      fragranceType: 'Woody',
      gender: 'Men',
      season: 'Winter',
      topNotes: 'Cedar, Pine',
      middleNotes: 'Vetiver, Patchouli',
      baseNotes: 'Sandalwood, Musk',
      longevity: '7+ hours',
      sillage: 'Strong',
      isOriginal: false,
      isLuxuryBottle: true,
      tier: 'top',
      inStock: true,
      stockQuantity: 56,
      rating: 4.7,
      reviewCount: 98,
      images: JSON.stringify(['/products/mystic-woods.png']),
      mainImage: '/products/mystic-woods.png',
      variants: {
        create: [
          { size: 30, price: 1100, mrp: 1400, sku: 'MW-30', stock: 20 },
          { size: 50, price: 1600, mrp: 2000, sku: 'MW-50', stock: 18 },
          { size: 100, price: 2800, mrp: 3500, sku: 'MW-100', stock: 18 },
        ]
      }
    },
    {
      name: 'Citrus Splash',
      nameEn: 'Citrus Splash',
      nameBn: 'সিট্রাস স্প্ল্যাশ',
      slug: 'citrus-splash',
      description: 'Refreshing citrus fragrance for everyday wear',
      descriptionEn: 'Refreshing citrus fragrance for everyday wear',
      descriptionBn: 'প্রতিদিনের ব্যবহারের জন্য সতেজ সিট্রাস সুগন্ধি',
      categoryId: categories[2].id,
      brand: 'UBAQ',
      fragranceType: 'Citrus',
      gender: 'Unisex',
      season: 'Summer',
      topNotes: 'Lemon, Orange',
      middleNotes: 'Grapefruit, Mint',
      baseNotes: 'Musk, Vetiver',
      longevity: '3-4 hours',
      sillage: 'Moderate',
      isOriginal: false,
      isLuxuryBottle: false,
      tier: 'low',
      inStock: true,
      stockQuantity: 120,
      rating: 4.3,
      reviewCount: 67,
      images: JSON.stringify(['/products/citrus-splash.png']),
      mainImage: '/products/citrus-splash.png',
      variants: {
        create: [
          { size: 30, price: 600, mrp: 750, sku: 'CS-30', stock: 50 },
          { size: 50, price: 900, mrp: 1100, sku: 'CS-50', stock: 40 },
          { size: 100, price: 1500, mrp: 1800, sku: 'CS-100', stock: 30 },
        ]
      }
    },
  ]

  for (const product of products) {
    const existing = await db.product.findUnique({
      where: { slug: product.slug }
    })
    
    if (!existing) {
      await db.product.create({
        data: product as unknown as Record<string, unknown>
      })
      console.log('✅ Created product:', product.nameEn)
    }
  }

  // Create sample discounts
  const discounts = [
    {
      name: 'Summer Sale',
      nameEn: 'Summer Sale',
      nameBn: 'সামার সেল',
      type: 'percentage',
      value: 15,
      code: 'SUMMER15',
      minPurchase: 1000,
      maxDiscount: 500,
      startDate: new Date(Date.now() - 86400000 * 30),
      endDate: new Date(Date.now() + 86400000 * 30),
      isActive: true,
    },
    {
      name: 'Buy One Get One',
      nameEn: 'Buy One Get One',
      nameBn: 'একটি কিনুন একটি পান',
      type: 'bogo',
      value: 0,
      code: 'BOGO2024',
      startDate: new Date(Date.now() - 86400000 * 7),
      endDate: new Date(Date.now() + 86400000 * 60),
      isActive: true,
    },
    {
      name: 'Flat 200 Off',
      nameEn: 'Flat 200 Off',
      nameBn: '২০০ টাকা ছাড়',
      type: 'fixed',
      value: 200,
      code: 'FLAT200',
      minPurchase: 1500,
      startDate: new Date(Date.now() - 86400000 * 10),
      endDate: new Date(Date.now() + 86400000 * 20),
      isActive: true,
    },
  ]

  for (const discount of discounts) {
    const existing = await db.discount.findUnique({
      where: { code: discount.code }
    })
    
    if (!existing) {
      await db.discount.create({ data: discount })
      console.log('✅ Created discount:', discount.nameEn)
    }
  }

  console.log('🎉 Seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
