'use client'

import { useComparisonStore, useLanguageStore, Product } from '@/store'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { X, ShoppingBag } from 'lucide-react'
import Image from 'next/image'
import { formatCurrency } from '@/lib/utils'
import { useCartStore } from '@/store'

interface ComparisonModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function ComparisonModal({ open, onOpenChange }: ComparisonModalProps) {
  const { items, removeFromComparison, clearComparison } = useComparisonStore()
  const { language } = useLanguageStore()
  const { addItem } = useCartStore()

  if (items.length === 0) {
    return null
  }

  const getComparisonAttributes = (product: Product) => [
    { label: 'Price (50ml)', labelBn: 'মূল্য (৫০মিলি)', value: formatCurrency(product.variants.find(v => v.size === 50)?.price || product.variants[0]?.price || 0) },
    { label: 'Fragrance Type', labelBn: 'ফ্র্যাগ্রেন্স টাইপ', value: product.fragranceType },
    { label: 'Gender', labelBn: 'লিঙ্গ', value: product.gender },
    { label: 'Season', labelBn: 'ঋতু', value: product.season || 'All' },
    { label: 'Top Notes', labelBn: 'টপ নোটস', value: product.topNotes || '-' },
    { label: 'Middle Notes', labelBn: 'মিডল নোটস', value: product.middleNotes || '-' },
    { label: 'Base Notes', labelBn: 'বেস নোটস', value: product.baseNotes || '-' },
    { label: 'Longevity', labelBn: 'স্থায়িত্ব', value: product.longevity || '-' },
    { label: 'Rating', labelBn: 'রেটিং', value: `${product.rating.toFixed(1)} (${product.reviewCount})` },
  ]

  const handleAddToCart = (product: Product) => {
    const variant = product.variants.find(v => v.size === 50) || product.variants[0]
    if (variant) {
      addItem(product, variant)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>{language === 'en' ? 'Compare Products' : 'পণ্য তুলনা'}</span>
            <Button variant="ghost" size="sm" onClick={clearComparison}>
              {language === 'en' ? 'Clear All' : 'সব মুছুন'}
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="grid gap-4" style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
          {items.map((item) => (
            <div key={item.productId} className="space-y-4">
              {/* Product Header */}
              <div className="relative aspect-square bg-muted rounded-lg overflow-hidden">
                {item.product.mainImage ? (
                  <Image
                    src={item.product.mainImage}
                    alt={item.product.nameEn}
                    fill
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <ShoppingBag className="h-12 w-12 text-muted-foreground" />
                  </div>
                )}
                <Button
                  variant="secondary"
                  size="icon"
                  className="absolute top-2 right-2 h-6 w-6"
                  onClick={() => removeFromComparison(item.productId)}
                >
                  <X className="h-4 w-4" />
                </Button>
                {item.product.isOriginal && (
                  <Badge className="absolute bottom-2 left-2 bg-gradient-to-r from-amber-500 to-rose-500">
                    UBAQ Original
                  </Badge>
                )}
              </div>

              {/* Product Name */}
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wide">
                  {item.product.brand}
                </p>
                <h3 className="font-semibold line-clamp-2">
                  {language === 'en' ? item.product.nameEn : item.product.nameBn || item.product.nameEn}
                </h3>
              </div>

              {/* Attributes */}
              <div className="space-y-3">
                {getComparisonAttributes(item.product).map((attr) => (
                  <div key={attr.label} className="text-sm">
                    <p className="text-muted-foreground">{language === 'en' ? attr.label : attr.labelBn}</p>
                    <p className="font-medium">{attr.value}</p>
                  </div>
                ))}
              </div>

              {/* Add to Cart Button */}
              <Button className="w-full" size="sm" onClick={() => handleAddToCart(item.product)}>
                <ShoppingBag className="h-4 w-4 mr-2" />
                {language === 'en' ? 'Add to Cart' : 'কার্টে যোগ করুন'}
              </Button>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  )
}
