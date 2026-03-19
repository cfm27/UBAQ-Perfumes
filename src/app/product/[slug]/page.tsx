'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { useLanguageStore, Product, ProductVariant, useCartStore, useWishlistStore, useComparisonStore } from '@/store'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingSupport from '@/components/layout/FloatingSupport'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Star, Heart, GitCompare, ShoppingBag, Truck, Shield, RotateCcw, Minus, Plus, Share2 } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { formatCurrency } from '@/lib/utils'
import { motion } from 'framer-motion'

// Sample product data (in real app, this would come from API)
const sampleProduct: Product = {
  id: '1',
  name: 'Midnight Rose',
  nameEn: 'Midnight Rose',
  nameBn: 'মিডনাইট রোজ',
  slug: 'midnight-rose',
  description: 'A captivating fragrance that embodies the essence of a moonlit garden. Midnight Rose opens with a burst of fresh bergamot and delicate rose petals, leading to a heart of romantic jasmine and peony. The base notes of warm musk and sandalwood create a lasting impression that lingers through the night.',
  descriptionEn: 'A captivating fragrance that embodies the essence of a moonlit garden. Midnight Rose opens with a burst of fresh bergamot and delicate rose petals, leading to a heart of romantic jasmine and peony. The base notes of warm musk and sandalwood create a lasting impression that lingers through the night.',
  descriptionBn: 'একটি মনোরম সুগন্ধি যা চাঁদনি রাতের বাগানের সারমর্ম ধারণ করে। মিডনাইট রোজ তাজা বার্গামট এবং নাজুক গোলাপের পাপড়ি দিয়ে শুরু হয়, যা রোমান্টিক জুঁই এবং পিওনির হৃদয়ে নিয়ে যায়। উষ্ণ কস্তুরি এবং চন্দন কাঠের বেস নোট রাত জুড়ে স্থায়ী একটি ছাপ তৈরি করে।',
  categoryId: '1',
  brand: 'UBAQ',
  fragranceType: 'Floral',
  gender: 'Women',
  season: 'Winter',
  images: '[]',
  isOriginal: false,
  isLuxuryBottle: false,
  tier: 'top',
  inStock: true,
  stockQuantity: 50,
  rating: 4.8,
  reviewCount: 124,
  topNotes: 'Rose, Bergamot, Pink Pepper',
  middleNotes: 'Jasmine, Peony, Magnolia',
  baseNotes: 'Musk, Sandalwood, Amber',
  longevity: '7+ hours',
  sillage: 'Strong',
  variants: [
    { id: '1-30', productId: '1', size: 30, price: 2500, mrp: 3000, sku: 'MR-30', stock: 20 },
    { id: '1-50', productId: '1', size: 50, price: 3500, mrp: 4500, sku: 'MR-50', stock: 15 },
    { id: '1-100', productId: '1', size: 100, price: 5500, mrp: 7000, sku: 'MR-100', stock: 15 },
  ],
}

const sampleReviews = [
  {
    id: '1',
    userName: 'Fatima Rahman',
    rating: 5,
    title: 'Absolutely stunning!',
    comment: 'This perfume is absolutely gorgeous. The rose notes are prominent but not overwhelming, and it lasts all day. I get compliments every time I wear it.',
    date: '2024-01-15',
    verified: true,
  },
  {
    id: '2',
    userName: 'Nadia Islam',
    rating: 4,
    title: 'Beautiful scent, moderate longevity',
    comment: 'The fragrance itself is beautiful and elegant. Perfect for evening wear. The only reason I\'m giving 4 stars is that I wish it lasted a bit longer on my skin.',
    date: '2024-01-10',
    verified: true,
  },
  {
    id: '3',
    userName: 'Tasnim Ahmed',
    rating: 5,
    title: 'My new signature scent',
    comment: 'I\'ve been searching for the perfect rose perfume and this is it! It\'s sophisticated, feminine, and the quality is excellent for the price.',
    date: '2024-01-05',
    verified: true,
  },
]

export default function ProductDetailPage() {
  const params = useParams()
  const slug = params.slug as string
  const { language, t } = useLanguageStore()
  const { addItem, items: cartItems } = useCartStore()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore()
  const { addToComparison, isInComparison } = useComparisonStore()
  
  const [selectedSize, setSelectedSize] = useState(sampleProduct.variants[1]?.size || 50)
  const [quantity, setQuantity] = useState(1)
  
  const selectedVariant = sampleProduct.variants.find(v => v.size === selectedSize) || sampleProduct.variants[0]
  const isWishlisted = isInWishlist(sampleProduct.id)
  const isComparing = isInComparison(sampleProduct.id)
  
  const discount = selectedVariant && selectedVariant.mrp > selectedVariant.price
    ? Math.round(((selectedVariant.mrp - selectedVariant.price) / selectedVariant.mrp) * 100)
    : 0

  const handleAddToCart = () => {
    if (selectedVariant && sampleProduct.inStock) {
      addItem(sampleProduct, selectedVariant, quantity)
    }
  }

  const handleWishlist = () => {
    if (isWishlisted) {
      removeFromWishlist(sampleProduct.id)
    } else {
      addToWishlist(sampleProduct.id)
    }
  }

  const handleCompare = () => {
    if (!isComparing) {
      addToComparison(sampleProduct)
    }
  }

  const relatedProducts: Product[] = [
    { ...sampleProduct, id: 'r1', nameEn: 'Rose Petals', nameBn: 'রোজ পেটালস', slug: 'rose-petals', variants: [{ id: 'r1-50', productId: 'r1', size: 50, price: 2900, mrp: 3500, sku: 'RP-50', stock: 11 }], brand: 'Floral Collection', rating: 4.5, reviewCount: 91, inStock: true, isOriginal: false, isLuxuryBottle: false, tier: 'middle', stockQuantity: 32, images: '[]', fragranceType: 'Floral', gender: 'Women', season: 'All' },
    { ...sampleProduct, id: 'r2', nameEn: 'Spring Garden', nameBn: 'স্প্রিং গার্ডেন', slug: 'spring-garden', variants: [{ id: 'r2-50', productId: 'r2', size: 50, price: 1800, mrp: 2200, sku: 'SG-50', stock: 20 }], brand: 'Nature Collection', rating: 4.4, reviewCount: 112, inStock: true, isOriginal: false, isLuxuryBottle: false, tier: 'low', stockQuantity: 60, images: '[]', fragranceType: 'Floral', gender: 'Women', season: 'Summer' },
    { ...sampleProduct, id: 'r3', nameEn: 'Velvet Night', nameBn: 'ভেলভেট নাইট', slug: 'velvet-night', variants: [{ id: 'r3-50', productId: 'r3', size: 50, price: 4200, mrp: 5000, sku: 'VN-50', stock: 7 }], brand: 'UBAQ Original', rating: 4.7, reviewCount: 98, inStock: true, isOriginal: true, isLuxuryBottle: false, tier: 'top', stockQuantity: 20, images: '[]', fragranceType: 'Woody', gender: 'Men', season: 'Winter' },
    { ...sampleProduct, id: 'r4', nameEn: 'Royal Oud', nameBn: 'রয়্যাল ওউদ', slug: 'royal-oud', variants: [{ id: 'r4-50', productId: 'r4', size: 50, price: 6800, mrp: 7500, sku: 'RO-50', stock: 5 }], brand: 'UBAQ Premium', rating: 4.9, reviewCount: 203, inStock: true, isOriginal: true, isLuxuryBottle: true, tier: 'top', stockQuantity: 15, images: '[]', fragranceType: 'Woody', gender: 'Men', season: 'Winter' },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="text-sm text-muted-foreground mb-6">
            <Link href="/" className="hover:text-foreground">{language === 'en' ? 'Home' : 'হোম'}</Link>
            {' / '}
            <Link href="/shop" className="hover:text-foreground">{language === 'en' ? 'Shop' : 'দোকান'}</Link>
            {' / '}
            <span className="text-foreground">{language === 'en' ? sampleProduct.nameEn : sampleProduct.nameBn}</span>
          </nav>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Product Images */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-4"
            >
              <div className="relative aspect-square bg-muted rounded-2xl overflow-hidden">
                {sampleProduct.mainImage ? (
                  <Image
                    src={sampleProduct.mainImage}
                    alt={language === 'en' ? sampleProduct.nameEn : (sampleProduct.nameBn || sampleProduct.nameEn)}
                    fill
                    className="object-cover"
                    priority
                  />
                ) : (
                  <div className="flex items-center justify-center h-full bg-gradient-to-br from-rose-100 to-amber-100 dark:from-rose-950/30 dark:to-amber-950/30">
                    <ShoppingBag className="h-24 w-24 text-muted-foreground/50" />
                  </div>
                )}
                
                {/* Badges */}
                {sampleProduct.isOriginal && (
                  <Badge className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-rose-500 text-white">
                    UBAQ Original
                  </Badge>
                )}
                {discount > 0 && (
                  <Badge className="absolute top-4 right-4 bg-green-500 text-white">
                    -{discount}% OFF
                  </Badge>
                )}
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              {/* Brand & Name */}
              <div>
                {sampleProduct.brand && (
                  <p className="text-sm text-muted-foreground uppercase tracking-wide mb-1">
                    {sampleProduct.brand}
                  </p>
                )}
                <h1 className="text-3xl font-bold">
                  {language === 'en' ? sampleProduct.nameEn : sampleProduct.nameBn}
                </h1>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-5 w-5 ${
                        star <= Math.round(sampleProduct.rating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-muted-foreground'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-muted-foreground">
                  {sampleProduct.rating.toFixed(1)} ({sampleProduct.reviewCount} {language === 'en' ? 'reviews' : 'রিভিউ'})
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold">
                  {formatCurrency(selectedVariant?.price || 0)}
                </span>
                {selectedVariant && selectedVariant.mrp > selectedVariant.price && (
                  <span className="text-lg text-muted-foreground line-through">
                    {formatCurrency(selectedVariant.mrp)}
                  </span>
                )}
              </div>

              {/* Size Selection */}
              <div className="space-y-3">
                <Label>{t('product.size')}</Label>
                <div className="flex gap-3">
                  {sampleProduct.variants.map((variant) => (
                    <Button
                      key={variant.id}
                      variant={selectedSize === variant.size ? 'default' : 'outline'}
                      className="h-12 px-6"
                      onClick={() => setSelectedSize(variant.size)}
                    >
                      {variant.size}ml
                    </Button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="space-y-3">
                <Label>{language === 'en' ? 'Quantity' : 'পরিমাণ'}</Label>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border rounded-lg">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      disabled={quantity <= 1}
                    >
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-12 text-center">{quantity}</span>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => setQuantity(quantity + 1)}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {selectedVariant?.stock || 0} {language === 'en' ? 'in stock' : 'স্টকে আছে'}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  size="lg"
                  className="flex-1 gap-2"
                  onClick={handleAddToCart}
                  disabled={!sampleProduct.inStock}
                >
                  <ShoppingBag className="h-5 w-5" />
                  {sampleProduct.inStock 
                    ? (language === 'en' ? 'Add to Cart' : 'কার্টে যোগ করুন')
                    : (language === 'en' ? 'Out of Stock' : 'স্টক শেষ')}
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={handleWishlist}
                >
                  <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={handleCompare}
                  disabled={isComparing}
                >
                  <GitCompare className={`h-5 w-5 ${isComparing ? 'text-primary' : ''}`} />
                </Button>
              </div>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="flex flex-col items-center text-center p-3 bg-muted/50 rounded-lg">
                  <Truck className="h-5 w-5 text-primary mb-2" />
                  <span className="text-xs">{language === 'en' ? 'Free Shipping' : 'ফ্রি শিপিং'}</span>
                </div>
                <div className="flex flex-col items-center text-center p-3 bg-muted/50 rounded-lg">
                  <Shield className="h-5 w-5 text-primary mb-2" />
                  <span className="text-xs">{language === 'en' ? '100% Authentic' : '১০০% অরিজিনাল'}</span>
                </div>
                <div className="flex flex-col items-center text-center p-3 bg-muted/50 rounded-lg">
                  <RotateCcw className="h-5 w-5 text-primary mb-2" />
                  <span className="text-xs">{language === 'en' ? '7-Day Returns' : '৭ দিনের রিটার্ন'}</span>
                </div>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">{language === 'en' ? 'Fragrance Type:' : 'ফ্র্যাগ্রেন্স টাইপ:'}</span>
                  <span className="ml-2 font-medium">{sampleProduct.fragranceType}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">{language === 'en' ? 'Gender:' : 'লিঙ্গ:'}</span>
                  <span className="ml-2 font-medium">{sampleProduct.gender}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">{language === 'en' ? 'Season:' : 'ঋতু:'}</span>
                  <span className="ml-2 font-medium">{sampleProduct.season}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">{language === 'en' ? 'Longevity:' : 'স্থায়িত্ব:'}</span>
                  <span className="ml-2 font-medium">{sampleProduct.longevity}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Tabs */}
          <div className="mt-12">
            <Tabs defaultValue="description">
              <TabsList className="w-full justify-start">
                <TabsTrigger value="description">{t('product.description')}</TabsTrigger>
                <TabsTrigger value="notes">{language === 'en' ? 'Fragrance Notes' : 'ফ্র্যাগ্রেন্স নোটস'}</TabsTrigger>
                <TabsTrigger value="reviews">{t('product.reviews')} ({sampleProduct.reviewCount})</TabsTrigger>
              </TabsList>
              
              <TabsContent value="description" className="mt-6">
                <div className="prose max-w-none">
                  <p className="text-muted-foreground leading-relaxed">
                    {language === 'en' ? sampleProduct.descriptionEn : sampleProduct.descriptionBn}
                  </p>
                </div>
              </TabsContent>
              
              <TabsContent value="notes" className="mt-6">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="p-6 bg-muted/30 rounded-xl">
                    <h3 className="font-semibold mb-3">{t('product.topNotes')}</h3>
                    <p className="text-muted-foreground">{sampleProduct.topNotes}</p>
                  </div>
                  <div className="p-6 bg-muted/30 rounded-xl">
                    <h3 className="font-semibold mb-3">{t('product.middleNotes')}</h3>
                    <p className="text-muted-foreground">{sampleProduct.middleNotes}</p>
                  </div>
                  <div className="p-6 bg-muted/30 rounded-xl">
                    <h3 className="font-semibold mb-3">{t('product.baseNotes')}</h3>
                    <p className="text-muted-foreground">{sampleProduct.baseNotes}</p>
                  </div>
                </div>
              </TabsContent>
              
              <TabsContent value="reviews" className="mt-6">
                <div className="space-y-6">
                  {sampleReviews.map((review) => (
                    <div key={review.id} className="p-6 bg-muted/30 rounded-xl">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <div className="flex items-center gap-3">
                            <span className="font-medium">{review.userName}</span>
                            {review.verified && (
                              <Badge variant="secondary" className="text-xs">
                                {language === 'en' ? 'Verified Purchase' : 'ভেরিফাইড ক্রেতা'}
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-1 mt-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= review.rating
                                    ? 'fill-amber-400 text-amber-400'
                                    : 'text-muted-foreground'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-muted-foreground">{review.date}</span>
                      </div>
                      <h4 className="font-medium mb-2">{review.title}</h4>
                      <p className="text-muted-foreground">{review.comment}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>

          {/* Related Products */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">
              {language === 'en' ? 'You May Also Like' : 'আপনি আরও পছন্দ করতে পারেন'}
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((product, index) => (
                <Link
                  key={product.id}
                  href={`/product/${product.slug}`}
                  className="group"
                >
                  <div className="aspect-square bg-muted rounded-lg mb-3 overflow-hidden">
                    <div className="flex items-center justify-center h-full group-hover:scale-105 transition-transform">
                      <ShoppingBag className="h-12 w-12 text-muted-foreground/50" />
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground">{product.brand}</p>
                  <h3 className="font-medium line-clamp-1">
                    {language === 'en' ? product.nameEn : product.nameBn}
                  </h3>
                  <p className="text-sm font-bold mt-1">
                    {formatCurrency(product.variants[0]?.price || 0)}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingSupport />
    </div>
  )
}

// Helper component for Label
function Label({ children }: { children: React.ReactNode }) {
  return <span className="text-sm font-medium">{children}</span>
}
