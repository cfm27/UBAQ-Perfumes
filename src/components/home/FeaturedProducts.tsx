'use client'

import { useState, useEffect } from 'react'
import ProductCard from '@/components/product/ProductCard'
import { Button } from '@/components/ui/button'
import { useLanguageStore, Product } from '@/store'
import Link from 'next/link'
import { ArrowRight, Loader2 } from 'lucide-react'

interface FeaturedProductsProps {
  title: string
  titleBn?: string
  showViewAll?: boolean
  viewAllHref?: string
  products?: Product[]
  filter?: {
    isOriginal?: boolean
    tier?: string
    fragranceType?: string
    gender?: string
  }
  limit?: number
}

export default function FeaturedProducts({
  title,
  titleBn,
  showViewAll = true,
  viewAllHref = '/shop',
  products: propProducts,
  filter,
  limit = 8,
}: FeaturedProductsProps) {
  const { language } = useLanguageStore()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (propProducts) {
      setProducts(propProducts)
      setLoading(false)
      return
    }

    fetchProducts()
  }, [propProducts, filter, limit])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (filter?.isOriginal) params.append('isOriginal', 'true')
      if (filter?.tier) params.append('tier', filter.tier)
      if (filter?.fragranceType) params.append('fragranceType', filter.fragranceType)
      if (filter?.gender) params.append('gender', filter.gender)
      params.append('limit', limit.toString())

      const response = await fetch(`/api/products?${params.toString()}`)
      const data = await response.json()
      
      if (data.products) {
        setProducts(data.products)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">
            {language === 'en' ? title : titleBn || title}
          </h2>
          {showViewAll && (
            <Button variant="ghost" className="gap-2" asChild>
              <Link href={viewAllHref}>
                {language === 'en' ? 'View All' : 'সব দেখুন'}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          )}
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            {language === 'en' ? 'No products found' : 'কোনো পণ্য পাওয়া যায়নি'}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
