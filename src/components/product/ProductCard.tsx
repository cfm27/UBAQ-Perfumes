'use client'

import { Product } from '@/store'
import { useLanguageStore, useCartStore, useWishlistStore, useComparisonStore } from '@/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShoppingBag, Heart, GitCompare, Star } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import { formatCurrency } from '@/lib/utils'
import { motion } from 'framer-motion'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
  index?: number
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { language } = useLanguageStore()
  const { addItem } = useCartStore()
  const { addItem: addToWishlist, removeItem: removeFromWishlist, isInWishlist } = useWishlistStore()
  const { addToComparison, isInComparison } = useComparisonStore()
  const [selectedSize, setSelectedSize] = useState(product.variants[0]?.size || 50)

  const selectedVariant = product.variants.find((v) => v.size === selectedSize) || product.variants[0]
  const isWishlisted = isInWishlist(product.id)
  const isComparing = isInComparison(product.id)

  const discount = selectedVariant && selectedVariant.mrp > selectedVariant.price
    ? Math.round(((selectedVariant.mrp - selectedVariant.price) / selectedVariant.mrp) * 100)
    : 0

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (selectedVariant && product.inStock) {
      addItem(product, selectedVariant)
    }
  }

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (isWishlisted) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product.id)
    }
  }

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!isComparing) {
      addToComparison(product)
    }
  }

  const getTierBadge = () => {
    switch (product.tier) {
      case 'top':
        return <Badge className="absolute top-2 left-2 bg-amber-500">Premium</Badge>
      case 'low':
        return <Badge className="absolute top-2 left-2" variant="secondary">Budget</Badge>
      default:
        return null
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
    >
      <Link href={`/product/${product.slug}`}>
        <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300">
          <div className="relative aspect-square bg-muted">
            {product.mainImage ? (
              <Image
                src={product.mainImage}
                alt={language === 'en' ? product.nameEn : product.nameBn || product.nameEn}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            ) : (
              <div className="flex items-center justify-center h-full">
                <ShoppingBag className="h-12 w-12 text-muted-foreground" />
              </div>
            )}
            
            {/* Badges */}
            {getTierBadge()}
            {product.isOriginal && (
              <Badge className="absolute top-2 right-2 bg-gradient-to-r from-amber-500 to-rose-500">
                UBAQ Original
              </Badge>
            )}
            {discount > 0 && (
              <Badge className="absolute bottom-2 left-2 bg-green-500">
                -{discount}%
              </Badge>
            )}
            {!product.inStock && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <Badge variant="destructive">Out of Stock</Badge>
              </div>
            )}

            {/* Hover Actions */}
            <div className="absolute top-2 right-2 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <Button
                variant="secondary"
                size="icon"
                className="h-8 w-8"
                onClick={handleWishlist}
              >
                <Heart className={`h-4 w-4 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="h-8 w-8"
                onClick={handleCompare}
                disabled={isComparing}
              >
                <GitCompare className={`h-4 w-4 ${isComparing ? 'text-primary' : ''}`} />
              </Button>
            </div>
          </div>

          <CardContent className="p-4">
            <div className="space-y-2">
              {/* Brand */}
              {product.brand && (
                <p className="text-xs text-muted-foreground uppercase tracking-wide">
                  {product.brand}
                </p>
              )}

              {/* Name */}
              <h3 className="font-semibold line-clamp-1">
                {language === 'en' ? product.nameEn : product.nameBn || product.nameEn}
              </h3>

              {/* Rating */}
              {product.rating > 0 && (
                <div className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <span className="text-xs text-muted-foreground">
                    {product.rating.toFixed(1)} ({product.reviewCount})
                  </span>
                </div>
              )}

              {/* Size Options */}
              {product.variants.length > 1 && (
                <div className="flex gap-1">
                  {product.variants.map((variant) => (
                    <Button
                      key={variant.id}
                      variant={selectedSize === variant.size ? 'default' : 'outline'}
                      size="sm"
                      className="h-6 px-2 text-xs"
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setSelectedSize(variant.size)
                      }}
                    >
                      {variant.size}ml
                    </Button>
                  ))}
                </div>
              )}

              {/* Price */}
              {selectedVariant && (
                <div className="flex flex-wrap items-baseline gap-1.5 min-h-[28px]">
                  <span className="font-bold text-base sm:text-lg whitespace-nowrap">
                    {formatCurrency(selectedVariant.price)}
                  </span>
                  {selectedVariant.mrp > selectedVariant.price && (
                    <span className="text-xs sm:text-sm text-muted-foreground line-through whitespace-nowrap">
                      {formatCurrency(selectedVariant.mrp)}
                    </span>
                  )}
                </div>
              )}

              {/* Add to Cart Button */}
              <Button
                className="w-full mt-2"
                size="sm"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                <ShoppingBag className="h-4 w-4 mr-2" />
                {product.inStock ? 'Add to Cart' : 'Out of Stock'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
}
