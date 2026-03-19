import { db } from '../src/lib/db'

async function updateProductImages() {
  console.log('🖼️ Updating product images...\n')

  const imageMap: Record<string, { images: string; mainImage: string }> = {
    'oud-arabian-nights': {
      images: JSON.stringify(['/products/oud-arabian-nights.png']),
      mainImage: '/products/oud-arabian-nights.png',
    },
    'rose-petals': {
      images: JSON.stringify(['/products/rose-petals.png']),
      mainImage: '/products/rose-petals.png',
    },
    'ocean-breeze': {
      images: JSON.stringify(['/products/ocean-breeze.png']),
      mainImage: '/products/ocean-breeze.png',
    },
    'mystic-woods': {
      images: JSON.stringify(['/products/mystic-woods.png']),
      mainImage: '/products/mystic-woods.png',
    },
    'citrus-splash': {
      images: JSON.stringify(['/products/citrus-splash.png']),
      mainImage: '/products/citrus-splash.png',
    },
  }

  let updated = 0

  for (const [slug, imageData] of Object.entries(imageMap)) {
    try {
      const result = await db.product.update({
        where: { slug },
        data: imageData,
      })
      console.log(`✅ Updated: ${result.nameEn}`)
      updated++
    } catch (error) {
      console.log(`⚠️ Product not found: ${slug}`)
    }
  }

  console.log(`\n🎉 Updated ${updated} products with images!`)
}

updateProductImages()
  .catch(console.error)
  .finally(() => db.$disconnect())
