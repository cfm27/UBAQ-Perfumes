'use client'

import { useLanguageStore, Product } from '@/store'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingSupport from '@/components/layout/FloatingSupport'
import ProductCard from '@/components/product/ProductCard'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import { Flower, TreeDeciduous, Citrus, Snowflake, Sparkles, Crown, Gift, Star } from 'lucide-react'
import Link from 'next/link'
import { useState } from 'react'

// Sample products
const allProducts: Product[] = [
  {
    id: '1', name: 'Midnight Rose', nameEn: 'Midnight Rose', nameBn: 'মিডনাইট রোজ', slug: 'midnight-rose',
    fragranceType: 'Floral', gender: 'Women', season: 'Winter', images: '[]',
    isOriginal: false, isLuxuryBottle: false, tier: 'top', inStock: true, stockQuantity: 50, rating: 4.8, reviewCount: 124,
    variants: [
      { id: '1-30', productId: '1', size: 30, price: 2500, mrp: 3000, sku: 'MR-30', stock: 20 },
      { id: '1-50', productId: '1', size: 50, price: 3500, mrp: 4500, sku: 'MR-50', stock: 15 },
      { id: '1-100', productId: '1', size: 100, price: 5500, mrp: 7000, sku: 'MR-100', stock: 15 },
    ],
    brand: 'UBAQ', topNotes: 'Rose, Bergamot', middleNotes: 'Jasmine, Peony', baseNotes: 'Musk, Sandalwood', longevity: '7+ hours',
  },
  {
    id: '2', name: 'Ocean Breeze', nameEn: 'Ocean Breeze', nameBn: 'ওশান ব্রিজ', slug: 'ocean-breeze',
    fragranceType: 'Cool', gender: 'Men', season: 'Summer', images: '[]',
    isOriginal: true, isLuxuryBottle: false, tier: 'middle', inStock: true, stockQuantity: 30, rating: 4.5, reviewCount: 89,
    variants: [
      { id: '2-30', productId: '2', size: 30, price: 1800, mrp: 2000, sku: 'OB-30', stock: 10 },
      { id: '2-50', productId: '2', size: 50, price: 2800, mrp: 3200, sku: 'OB-50', stock: 10 },
      { id: '2-100', productId: '2', size: 100, price: 4500, mrp: 5500, sku: 'OB-100', stock: 10 },
    ],
    brand: 'UBAQ Original', topNotes: 'Sea Salt, Mandarin', middleNotes: 'Water Lily, Coriander', baseNotes: 'Amber, Musk', longevity: '5-6 hours',
  },
  {
    id: '3', name: 'Golden Sandalwood', nameEn: 'Golden Sandalwood', nameBn: 'গোল্ডেন চন্দন', slug: 'golden-sandalwood',
    fragranceType: 'Woody', gender: 'Unisex', season: 'Winter', images: '[]',
    isOriginal: false, isLuxuryBottle: false, tier: 'top', inStock: true, stockQuantity: 25, rating: 4.9, reviewCount: 156,
    variants: [
      { id: '3-30', productId: '3', size: 30, price: 3200, mrp: 3500, sku: 'GS-30', stock: 8 },
      { id: '3-50', productId: '3', size: 50, price: 4800, mrp: 5500, sku: 'GS-50', stock: 9 },
      { id: '3-100', productId: '3', size: 100, price: 7500, mrp: 8500, sku: 'GS-100', stock: 8 },
    ],
    brand: 'Luxe Collection', topNotes: 'Sandalwood, Cardamom', middleNotes: 'Vetiver, Leather', baseNotes: 'Amber, Tonka Bean', longevity: '7+ hours',
  },
  {
    id: '5', name: 'Velvet Night', nameEn: 'Velvet Night', nameBn: 'ভেলভেট নাইট', slug: 'velvet-night',
    fragranceType: 'Woody', gender: 'Men', season: 'Winter', images: '[]',
    isOriginal: true, isLuxuryBottle: false, tier: 'top', inStock: true, stockQuantity: 20, rating: 4.7, reviewCount: 98,
    variants: [
      { id: '5-30', productId: '5', size: 30, price: 2800, mrp: 3200, sku: 'VN-30', stock: 7 },
      { id: '5-50', productId: '5', size: 50, price: 4200, mrp: 5000, sku: 'VN-50', stock: 7 },
      { id: '5-100', productId: '5', size: 100, price: 6800, mrp: 8000, sku: 'VN-100', stock: 6 },
    ],
    brand: 'UBAQ Original', topNotes: 'Bergamot, Black Pepper', middleNotes: 'Leather, Tobacco', baseNotes: 'Oud, Amber', longevity: '7+ hours',
  },
  {
    id: '7', name: 'Royal Oud', nameEn: 'Royal Oud', nameBn: 'রয়্যাল ওউদ', slug: 'royal-oud',
    fragranceType: 'Woody', gender: 'Men', season: 'Winter', images: '[]',
    isOriginal: true, isLuxuryBottle: true, tier: 'top', inStock: true, stockQuantity: 15, rating: 4.9, reviewCount: 203,
    variants: [
      { id: '7-30', productId: '7', size: 30, price: 4500, mrp: 5000, sku: 'RO-30', stock: 5 },
      { id: '7-50', productId: '7', size: 50, price: 6800, mrp: 7500, sku: 'RO-50', stock: 5 },
      { id: '7-100', productId: '7', size: 100, price: 10500, mrp: 12000, sku: 'RO-100', stock: 5 },
    ],
    brand: 'UBAQ Premium', topNotes: 'Oud, Saffron', middleNotes: 'Rose, Patchouli', baseNotes: 'Musk, Amber, Leather', longevity: '7+ hours',
  },
  {
    id: '9', name: 'Amber Nights', nameEn: 'Amber Nights', nameBn: 'অ্যাম্বার নাইটস', slug: 'amber-nights',
    fragranceType: 'Woody', gender: 'Unisex', season: 'Winter', images: '[]',
    isOriginal: true, isLuxuryBottle: false, tier: 'top', inStock: true, stockQuantity: 18, rating: 4.6, reviewCount: 87,
    variants: [
      { id: '9-30', productId: '9', size: 30, price: 3500, mrp: 4000, sku: 'AN-30', stock: 6 },
      { id: '9-50', productId: '9', size: 50, price: 5200, mrp: 6000, sku: 'AN-50', stock: 6 },
      { id: '9-100', productId: '9', size: 100, price: 8200, mrp: 9500, sku: 'AN-100', stock: 6 },
    ],
    brand: 'UBAQ Original', topNotes: 'Amber, Cinnamon', middleNotes: 'Vanilla, Clove', baseNotes: 'Sandalwood, Musk', longevity: '7+ hours',
  },
]

const collections = [
  {
    id: 'originals',
    title: 'UBAQ Originals',
    titleBn: 'ইউবিএকিউ অরিজিনালস',
    description: 'Our exclusive in-house collection, crafted with premium ingredients for a unique signature scent.',
    descriptionBn: 'আমাদের এক্সক্লুসিভ ইন-হাউস কালেকশন, ইউনিক সিগনেচার সুগন্ধের জন্য প্রিমিয়াম উপাদান দিয়ে তৈরি।',
    icon: Sparkles,
    color: 'from-amber-500 to-rose-500',
    filter: (p: Product) => p.isOriginal,
  },
  {
    id: 'premium',
    title: 'Premium Collection',
    titleBn: 'প্রিমিয়াম কালেকশন',
    description: 'Luxurious fragrances for special occasions. Long-lasting and sophisticated.',
    descriptionBn: 'বিশেষ অনুষ্ঠানের জন্য বিলাসবহুল সুগন্ধি। দীর্ঘস্থায়ী এবং সুরুচিপূর্ণ।',
    icon: Crown,
    color: 'from-purple-500 to-pink-500',
    filter: (p: Product) => p.tier === 'top',
  },
  {
    id: 'floral',
    title: 'Floral Collection',
    titleBn: 'ফ্লোরাল কালেকশন',
    description: 'Romantic and feminine scents inspired by blooming gardens.',
    descriptionBn: 'ফুল ফোটা বাগান দ্বারা অনুপ্রাণিত রোমান্টিক এবং নারীসুলভ সুগন্ধ।',
    icon: Flower,
    color: 'from-pink-400 to-rose-400',
    filter: (p: Product) => p.fragranceType === 'Floral',
  },
  {
    id: 'woody',
    title: 'Woody Collection',
    titleBn: 'উডি কালেকশন',
    description: 'Warm and earthy aromas for a sophisticated presence.',
    descriptionBn: 'পরিশীলিত উপস্থিতির জন্য উষ্ণ এবং মাটির সুগন্ধ।',
    icon: TreeDeciduous,
    color: 'from-amber-600 to-amber-800',
    filter: (p: Product) => p.fragranceType === 'Woody',
  },
  {
    id: 'fresh',
    title: 'Fresh & Cool',
    titleBn: 'ফ্রেশ ও কুল',
    description: 'Refreshing citrus and aquatic scents perfect for summer.',
    descriptionBn: 'গ্রীষ্মের জন্য পারফেক্ট রিফ্রেশিং সিট্রাস এবং অ্যাকোয়াটিক সুগন্ধ।',
    icon: Citrus,
    color: 'from-cyan-400 to-blue-400',
    filter: (p: Product) => p.fragranceType === 'Citrus' || p.fragranceType === 'Cool',
  },
  {
    id: 'luxury-bottles',
    title: 'Luxury Bottles',
    titleBn: 'লাক্সারি বোতল',
    description: 'Exquisite decorative bottles for collectors and gifting.',
    descriptionBn: 'সংগ্রাহক এবং উপহারের জন্য অসাধারণ সুন্দর ডেকোরেটিভ বোতল।',
    icon: Gift,
    color: 'from-slate-500 to-slate-700',
    filter: (p: Product) => p.isLuxuryBottle,
  },
]

export default function CollectionsPage() {
  const { language } = useLanguageStore()
  const [selectedCollection, setSelectedCollection] = useState<string | null>(null)

  const selectedCollectionData = collections.find(c => c.id === selectedCollection)
  const filteredProducts = selectedCollectionData 
    ? allProducts.filter(selectedCollectionData.filter)
    : allProducts

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 dark:from-amber-950/20 dark:via-rose-950/20 dark:to-purple-950/20 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Star className="h-4 w-4" />
                  Curated Collections
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Our Collections
                </h1>
                <h2 className="text-2xl text-muted-foreground">
                  আমাদের কালেকশন
                </h2>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Collections Grid */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            {/* Collection Buttons */}
            <div className="flex flex-wrap gap-3 justify-center mb-12">
              <Button
                variant={selectedCollection === null ? 'default' : 'outline'}
                onClick={() => setSelectedCollection(null)}
                className="gap-2"
              >
                <Star className="h-4 w-4" />
                {language === 'en' ? 'All Products' : 'সব পণ্য'}
              </Button>
              {collections.map((collection) => {
                const Icon = collection.icon
                return (
                  <Button
                    key={collection.id}
                    variant={selectedCollection === collection.id ? 'default' : 'outline'}
                    onClick={() => setSelectedCollection(collection.id)}
                    className="gap-2"
                  >
                    <Icon className="h-4 w-4" />
                    {language === 'en' ? collection.title : collection.titleBn}
                  </Button>
                )
              })}
            </div>

            {/* Selected Collection Info */}
            {selectedCollectionData && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto text-center mb-12"
              >
                <Card className={`border-0 bg-gradient-to-r ${selectedCollectionData.color} text-white`}>
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-2">
                      {language === 'en' ? selectedCollectionData.title : selectedCollectionData.titleBn}
                    </h2>
                    <p className="text-white/90">
                      {language === 'en' ? selectedCollectionData.description : selectedCollectionData.descriptionBn}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Products Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-muted-foreground">
                  {language === 'en' 
                    ? 'No products found in this collection.' 
                    : 'এই কালেকশনে কোনো পণ্য পাওয়া যায়নি।'}
                </p>
              </div>
            )}
          </div>
        </section>

        {/* Collection Cards */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-8">
              {language === 'en' ? 'Explore by Category' : 'ক্যাটাগরি অনুযায়ী ঘুরে দেখুন'}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {collections.map((collection, index) => {
                const Icon = collection.icon
                const productCount = allProducts.filter(collection.filter).length
                return (
                  <motion.div
                    key={collection.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <Card 
                      className="cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                      onClick={() => setSelectedCollection(collection.id)}
                    >
                      <CardContent className="p-6">
                        <div className={`w-14 h-14 rounded-full bg-gradient-to-r ${collection.color} flex items-center justify-center mb-4`}>
                          <Icon className="h-7 w-7 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">
                          {language === 'en' ? collection.title : collection.titleBn}
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">
                          {language === 'en' ? collection.description : collection.descriptionBn}
                        </p>
                        <div className="flex items-center justify-between">
                          <Badge variant="secondary">
                            {productCount} {language === 'en' ? 'products' : 'টি পণ্য'}
                          </Badge>
                          <Button variant="ghost" size="sm">
                            {language === 'en' ? 'View All' : 'সব দেখুন'} →
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingSupport />
    </div>
  )
}
