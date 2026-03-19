import ZAI from 'z-ai-web-dev-sdk';
import fs from 'fs';
import path from 'path';

const outputDir = './public/products';

// Product image prompts - elegant perfume bottles with matching aesthetics
const productImages = [
  {
    slug: 'oud-arabian-nights',
    prompt: 'Luxury perfume bottle with dark amber golden liquid, elegant glass bottle with gold accents, Middle Eastern oud fragrance, dramatic lighting, black background, premium product photography, 4K quality',
  },
  {
    slug: 'rose-petals',
    prompt: 'Elegant perfume bottle with soft pink rose liquid, feminine glass bottle with rose gold cap, romantic floral fragrance, soft pink lighting, white marble background, luxury beauty photography, 4K quality',
  },
  {
    slug: 'ocean-breeze',
    prompt: 'Modern perfume bottle with crystal clear aqua blue liquid, sleek glass design, fresh aquatic fragrance, ocean waves reflection, blue gradient background, clean minimalist photography, 4K quality',
  },
  {
    slug: 'mystic-woods',
    prompt: 'Premium perfume bottle with deep woody brown liquid, masculine dark glass bottle, woody forest fragrance, warm amber lighting, dark elegant background, luxury men\'s cologne photography, 4K quality',
  },
  {
    slug: 'citrus-splash',
    prompt: 'Fresh perfume bottle with bright yellow citrus liquid, modern clear glass design, zesty fresh fragrance, sunny bright lighting, white background with citrus slices, clean summer vibes photography, 4K quality',
  },
  {
    slug: 'golden-sandalwood',
    prompt: 'Luxurious perfume bottle with golden sandalwood liquid, ornate glass bottle with gold details, warm woody fragrance, golden hour lighting, dark elegant background, premium fragrance photography, 4K quality',
  },
  {
    slug: 'midnight-velvet',
    prompt: 'Sophisticated perfume bottle with deep purple blackberry liquid, sleek dark glass bottle, mysterious evening fragrance, dramatic spotlight, black velvet background, luxury night perfume photography, 4K quality',
  },
  {
    slug: 'amber-dreams',
    prompt: 'Elegant perfume bottle with warm amber honey liquid, vintage glass bottle design, sweet amber fragrance, warm golden lighting, beige silk background, classic luxury photography, 4K quality',
  },
];

async function generateProductImages() {
  console.log('🎨 Starting product image generation...\n');
  
  // Ensure output directory exists
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const zai = await ZAI.create();
  const results = [];

  for (const product of productImages) {
    const filename = `${product.slug}.png`;
    const outputPath = path.join(outputDir, filename);

    // Skip if image already exists
    if (fs.existsSync(outputPath)) {
      console.log(`✓ Skipping ${product.slug} - image already exists`);
      results.push({ slug: product.slug, path: `/products/${filename}`, cached: true });
      continue;
    }

    try {
      console.log(`📷 Generating image for: ${product.slug}`);
      
      const response = await zai.images.generations.create({
        prompt: product.prompt,
        size: '1024x1024',
      });

      const imageBase64 = response.data[0].base64;
      const buffer = Buffer.from(imageBase64, 'base64');
      fs.writeFileSync(outputPath, buffer);

      console.log(`✅ Generated: ${filename}`);
      results.push({ slug: product.slug, path: `/products/${filename}`, cached: false });
    } catch (error) {
      console.error(`❌ Failed to generate ${product.slug}:`, error);
      results.push({ slug: product.slug, error: true });
    }
  }

  console.log('\n🎉 Image generation complete!');
  console.log('\nResults:');
  results.forEach(r => {
    if (r.error) {
      console.log(`  ❌ ${r.slug} - Failed`);
    } else {
      console.log(`  ✅ ${r.slug} - ${r.path}`);
    }
  });

  return results;
}

generateProductImages().catch(console.error);
