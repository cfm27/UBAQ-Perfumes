'use client'

import { useState, useMemo, useEffect } from 'react'
import { useLanguageStore, Product } from '@/store'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingSupport from '@/components/layout/FloatingSupport'
import ProductCard from '@/components/product/ProductCard'
import ProductFilter from '@/components/product/ProductFilter'
import ComparisonModal from '@/components/product/ComparisonModal'
import { useComparisonStore, useUIStore } from '@/store'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet'
import { SlidersHorizontal, LayoutGrid, List, Loader2 } from 'lucide-react'

interface FilterState {
  fragranceType: string[]
  gender: string[]
  season: string[]
  priceRange: [number, number]
  isOriginal: boolean | null
  tier: string[]
}

export default function ShopPage() {
  const { language } = useLanguageStore()
  const { items: comparisonItems } = useComparisonStore()
  const { isComparisonOpen, setComparisonOpen } = useUIStore()
  
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState<FilterState>({
    fragranceType: [],
    gender: [],
    season: [],
    priceRange: [0, 15000],
    isOriginal: null,
    tier: [],
  })
  const [sortBy, setSortBy] = useState('featured')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [isFilterOpen, setIsFilterOpen] = useState(false)

  // Fetch products from API
  useEffect(() => {
    fetchProducts()
  }, [])

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/products')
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

  // Filter products
  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Filter by fragrance type
    if (filters.fragranceType.length > 0) {
      result = result.filter((p) => filters.fragranceType.includes(p.fragranceType))
    }

    // Filter by gender
    if (filters.gender.length > 0) {
      result = result.filter((p) => filters.gender.includes(p.gender))
    }

    // Filter by season
    if (filters.season.length > 0) {
      result = result.filter((p) => p.season && filters.season.includes(p.season))
    }

    // Filter by price range
    result = result.filter((p) => {
      const price = p.variants[0]?.price || 0
      return price >= filters.priceRange[0] && price <= filters.priceRange[1]
    })

    // Filter by UBAQ Originals
    if (filters.isOriginal !== null) {
      result = result.filter((p) => p.isOriginal === filters.isOriginal)
    }

    // Filter by tier
    if (filters.tier.length > 0) {
      result = result.filter((p) => filters.tier.includes(p.tier))
    }

    // Sort products
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => (a.variants[0]?.price || 0) - (b.variants[0]?.price || 0))
        break
      case 'price-high':
        result.sort((a, b) => (b.variants[0]?.price || 0) - (a.variants[0]?.price || 0))
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        // In real app, would sort by createdAt
        break
      default:
        // Featured - keep original order
        break
    }

    return result
  }, [products, filters, sortBy])

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold">
              {language === 'en' ? 'Shop All Fragrances' : 'সব সুগন্ধি কিনুন'}
            </h1>
            <p className="text-muted-foreground mt-2">
              {loading 
                ? (language === 'en' ? 'Loading products...' : 'পণ্য লোড হচ্ছে...')
                : (language === 'en' 
                  ? `Showing ${filteredProducts.length} products`
                  : `${filteredProducts.length}টি পণ্য দেখানো হচ্ছে`)}
            </p>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-24">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          ) : (
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Desktop Filters */}
              <aside className="hidden lg:block w-64 shrink-0">
                <ProductFilter
                  filters={filters}
                  onFilterChange={setFilters}
                  maxPrice={15000}
                />
              </aside>

              {/* Products Grid */}
              <div className="flex-1">
                {/* Toolbar */}
                <div className="flex items-center justify-between mb-6 gap-4">
                  {/* Mobile Filter Button */}
                  <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                    <SheetTrigger asChild>
                      <Button variant="outline" className="lg:hidden gap-2">
                        <SlidersHorizontal className="h-4 w-4" />
                        Filters
                      </Button>
                    </SheetTrigger>
                    <SheetContent side="left" className="w-80">
                      <SheetHeader>
                        <SheetTitle>Filters</SheetTitle>
                      </SheetHeader>
                      <div className="mt-6">
                        <ProductFilter
                          filters={filters}
                          onFilterChange={(newFilters) => {
                            setFilters(newFilters)
                          }}
                          maxPrice={15000}
                        />
                      </div>
                    </SheetContent>
                  </Sheet>

                  <div className="flex items-center gap-4 ml-auto">
                    {/* Sort */}
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-40">
                        <SelectValue placeholder="Sort by" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="featured">Featured</SelectItem>
                        <SelectItem value="newest">Newest</SelectItem>
                        <SelectItem value="price-low">Price: Low to High</SelectItem>
                        <SelectItem value="price-high">Price: High to Low</SelectItem>
                        <SelectItem value="rating">Top Rated</SelectItem>
                      </SelectContent>
                    </Select>

                    {/* View Mode */}
                    <div className="hidden sm:flex items-center gap-1">
                      <Button
                        variant={viewMode === 'grid' ? 'default' : 'ghost'}
                        size="icon"
                        onClick={() => setViewMode('grid')}
                      >
                        <LayoutGrid className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={viewMode === 'list' ? 'default' : 'ghost'}
                        size="icon"
                        onClick={() => setViewMode('list')}
                      >
                        <List className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                {/* Products */}
                {filteredProducts.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">
                      {language === 'en' 
                        ? 'No products found matching your filters.'
                        : 'আপনার ফিল্টারের সাথে মিলে এমন কোনো পণ্য পাওয়া যায়নি।'}
                    </p>
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => setFilters({
                        fragranceType: [],
                        gender: [],
                        season: [],
                        priceRange: [0, 15000],
                        isOriginal: null,
                        tier: [],
                      })}
                    >
                      Clear Filters
                    </Button>
                  </div>
                ) : (
                  <div className={`grid gap-6 ${
                    viewMode === 'grid' 
                      ? 'grid-cols-2 sm:grid-cols-3 xl:grid-cols-4' 
                      : 'grid-cols-1'
                  }`}>
                    {filteredProducts.map((product, index) => (
                      <ProductCard key={product.id} product={product} index={index} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
      <FloatingSupport />

      {/* Comparison Modal */}
      {comparisonItems.length > 0 && (
        <ComparisonModal open={isComparisonOpen} onOpenChange={setComparisonOpen} />
      )}
    </div>
  )
}
