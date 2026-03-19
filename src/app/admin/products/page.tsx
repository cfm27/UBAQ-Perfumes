'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import {
  Plus,
  Search,
  Edit,
  Trash2,
  MoreVertical,
  Package,
  X,
  Image as ImageIcon,
  Star,
  Link2,
  Upload,
  Loader2,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import Image from 'next/image'
import { useToast } from '@/hooks/use-toast'

interface ProductVariant {
  id: string
  size: number
  price: number
  mrp: number
  stock: number
  sku: string
}

interface ProductItem {
  id: string
  name: string
  nameEn: string
  nameBn: string | null
  slug: string
  brand: string | null
  fragranceType: string
  gender: string
  season: string | null
  tier: string
  inStock: boolean
  stockQuantity: number
  rating: number
  reviewCount: number
  images: string
  mainImage: string | null
  isOriginal: boolean
  isLuxuryBottle: boolean
  description: string | null
  descriptionEn: string | null
  descriptionBn: string | null
  topNotes: string | null
  middleNotes: string | null
  baseNotes: string | null
  longevity: string | null
  sillage: string | null
  variants: ProductVariant[]
}

const fragranceTypes = ['Floral', 'Woody', 'Citrus', 'Cool']
const genders = ['Men', 'Women', 'Unisex']
const seasons = ['Summer', 'Winter', 'All']
const tiers = ['top', 'middle', 'low']
const longevityOptions = ['1-2 hours', '3-4 hours', '4-5 hours', '5-6 hours', '7+ hours']
const sillageOptions = ['Intimate', 'Moderate', 'Strong']

interface UploadedImage {
  filename: string
  url: string
}

export default function AdminProductsPage() {
  const { toast } = useToast()
  const [products, setProducts] = useState<ProductItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState<string>('')
  const [filterGender, setFilterGender] = useState<string>('')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null)
  const [deleteProductId, setDeleteProductId] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)
  
  // Image upload state
  const [uploading, setUploading] = useState(false)
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([])
  const [loadingImages, setLoadingImages] = useState(false)

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    nameEn: '',
    nameBn: '',
    brand: '',
    fragranceType: 'Floral',
    gender: 'Unisex',
    season: 'All',
    tier: 'middle',
    description: '',
    topNotes: '',
    middleNotes: '',
    baseNotes: '',
    longevity: '',
    sillage: '',
    inStock: true,
    isOriginal: false,
    isLuxuryBottle: false,
    mainImage: '',
    imageUrls: [''],
    variants: [
      { size: 30, price: 0, mrp: 0, stock: 0, sku: '' },
      { size: 50, price: 0, mrp: 0, stock: 0, sku: '' },
      { size: 100, price: 0, mrp: 0, stock: 0, sku: '' },
    ],
  })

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
      toast({
        title: 'Error',
        description: 'Failed to fetch products',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }
  
  // Fetch uploaded images
  const fetchUploadedImages = async () => {
    try {
      setLoadingImages(true)
      const response = await fetch('/api/upload')
      const data = await response.json()
      if (data.success && data.images) {
        setUploadedImages(data.images)
      }
    } catch (error) {
      console.error('Error fetching uploaded images:', error)
    } finally {
      setLoadingImages(false)
    }
  }
  
  // Fetch uploaded images when dialog opens
  useEffect(() => {
    if (isAddDialogOpen || editingProduct) {
      fetchUploadedImages()
    }
  }, [isAddDialogOpen, editingProduct])

  // Filter products
  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.brand?.toLowerCase() || '').includes(searchQuery.toLowerCase())
    const matchesType = !filterType || product.fragranceType === filterType
    const matchesGender = !filterGender || product.gender === filterGender
    return matchesSearch && matchesType && matchesGender
  })

  const generateSKU = (name: string, size: number) => {
    const prefix = name.substring(0, 3).toUpperCase()
    return `${prefix}-${size}`
  }

  const handleAddProduct = async () => {
    if (!formData.name || !formData.nameEn) {
      toast({
        title: 'Error',
        description: 'Please fill in required fields (Name, Name EN)',
        variant: 'destructive',
      })
      return
    }

    try {
      setSaving(true)
      
      // Filter out empty image URLs
      const validImageUrls = formData.imageUrls.filter(url => url.trim() !== '')
      
      const productData = {
        name: formData.name,
        nameEn: formData.nameEn,
        nameBn: formData.nameBn || null,
        brand: formData.brand || null,
        fragranceType: formData.fragranceType,
        gender: formData.gender,
        season: formData.season,
        tier: formData.tier,
        description: formData.description || null,
        topNotes: formData.topNotes || null,
        middleNotes: formData.middleNotes || null,
        baseNotes: formData.baseNotes || null,
        longevity: formData.longevity || null,
        sillage: formData.sillage || null,
        inStock: formData.inStock,
        isOriginal: formData.isOriginal,
        isLuxuryBottle: formData.isLuxuryBottle,
        mainImage: formData.mainImage || null,
        images: JSON.stringify(validImageUrls),
        stockQuantity: formData.variants.reduce((sum, v) => sum + v.stock, 0),
        variants: formData.variants
          .filter(v => v.price > 0)
          .map(v => ({
            size: v.size,
            price: v.price,
            mrp: v.mrp,
            stock: v.stock,
            sku: v.sku || generateSKU(formData.name, v.size),
          })),
      }

      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData),
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Product added successfully',
        })
        setIsAddDialogOpen(false)
        resetForm()
        fetchProducts()
      } else {
        const error = await response.json()
        throw new Error(error.error || 'Failed to add product')
      }
    } catch (error) {
      console.error('Error adding product:', error)
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to add product',
        variant: 'destructive',
      })
    } finally {
      setSaving(false)
    }
  }

  const handleEditProduct = async () => {
    if (!editingProduct) return
    if (!formData.name || !formData.nameEn) {
      toast({
        title: 'Error',
        description: 'Please fill in required fields (Name, Name EN)',
        variant: 'destructive',
      })
      return
    }

    try {
      setSaving(true)
      
      // Filter out empty image URLs
      const validImageUrls = formData.imageUrls.filter(url => url.trim() !== '')
      
      const productData = {
        name: formData.name,
        nameEn: formData.nameEn,
        nameBn: formData.nameBn || null,
        brand: formData.brand || null,
        fragranceType: formData.fragranceType,
        gender: formData.gender,
        season: formData.season,
        tier: formData.tier,
        description: formData.description || null,
        topNotes: formData.topNotes || null,
        middleNotes: formData.middleNotes || null,
        baseNotes: formData.baseNotes || null,
        longevity: formData.longevity || null,
        sillage: formData.sillage || null,
        inStock: formData.inStock,
        isOriginal: formData.isOriginal,
        isLuxuryBottle: formData.isLuxuryBottle,
        mainImage: formData.mainImage || null,
        images: JSON.stringify(validImageUrls),
        stockQuantity: formData.variants.reduce((sum, v) => sum + v.stock, 0),
      }

      const response = await fetch(`/api/products/${editingProduct.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(productData),
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Product updated successfully',
        })
        setEditingProduct(null)
        resetForm()
        fetchProducts()
      } else {
        const error = await response.json()
        throw new Error(error.error || 'Failed to update product')
      }
    } catch (error) {
      console.error('Error updating product:', error)
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to update product',
        variant: 'destructive',
      })
    } finally {
      setSaving(false)
    }
  }

  const handleDeleteProduct = async () => {
    if (!deleteProductId) return

    try {
      const response = await fetch(`/api/products/${deleteProductId}`, {
        method: 'DELETE',
      })

      if (response.ok) {
        toast({
          title: 'Success',
          description: 'Product deleted successfully',
        })
        setProducts(products.filter((p) => p.id !== deleteProductId))
        setDeleteProductId(null)
      } else {
        const error = await response.json()
        throw new Error(error.error || 'Failed to delete product')
      }
    } catch (error) {
      console.error('Error deleting product:', error)
      toast({
        title: 'Error',
        description: error instanceof Error ? error.message : 'Failed to delete product',
        variant: 'destructive',
      })
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      nameEn: '',
      nameBn: '',
      brand: '',
      fragranceType: 'Floral',
      gender: 'Unisex',
      season: 'All',
      tier: 'middle',
      description: '',
      topNotes: '',
      middleNotes: '',
      baseNotes: '',
      longevity: '',
      sillage: '',
      inStock: true,
      isOriginal: false,
      isLuxuryBottle: false,
      mainImage: '',
      imageUrls: [''],
      variants: [
        { size: 30, price: 0, mrp: 0, stock: 0, sku: '' },
        { size: 50, price: 0, mrp: 0, stock: 0, sku: '' },
        { size: 100, price: 0, mrp: 0, stock: 0, sku: '' },
      ],
    })
  }

  const openEditDialog = (product: ProductItem) => {
    setEditingProduct(product)
    
    // Parse images from JSON string
    let imageUrls: string[] = ['']
    try {
      const parsed = JSON.parse(product.images || '[]')
      if (Array.isArray(parsed) && parsed.length > 0) {
        imageUrls = [...parsed, '']
      }
    } catch {
      imageUrls = ['']
    }
    
    setFormData({
      name: product.name,
      nameEn: product.nameEn,
      nameBn: product.nameBn || '',
      brand: product.brand || '',
      fragranceType: product.fragranceType,
      gender: product.gender,
      season: product.season || 'All',
      tier: product.tier,
      description: product.description || '',
      topNotes: product.topNotes || '',
      middleNotes: product.middleNotes || '',
      baseNotes: product.baseNotes || '',
      longevity: product.longevity || '',
      sillage: product.sillage || '',
      inStock: product.inStock,
      isOriginal: product.isOriginal,
      isLuxuryBottle: product.isLuxuryBottle,
      mainImage: product.mainImage || '',
      imageUrls,
      variants: product.variants.length > 0 
        ? product.variants.map(v => ({
            size: v.size,
            price: v.price,
            mrp: v.mrp,
            stock: v.stock,
            sku: v.sku,
          }))
        : [
            { size: 30, price: 0, mrp: 0, stock: 0, sku: '' },
            { size: 50, price: 0, mrp: 0, stock: 0, sku: '' },
            { size: 100, price: 0, mrp: 0, stock: 0, sku: '' },
          ],
    })
  }

  const addImageUrlField = () => {
    setFormData({ ...formData, imageUrls: [...formData.imageUrls, ''] })
  }

  const removeImageUrlField = (index: number) => {
    const newUrls = formData.imageUrls.filter((_, i) => i !== index)
    setFormData({ ...formData, imageUrls: newUrls.length > 0 ? newUrls : [''] })
  }

  const updateImageUrl = (index: number, url: string) => {
    const newUrls = [...formData.imageUrls]
    newUrls[index] = url
    setFormData({ ...formData, imageUrls: newUrls })
  }

  const setAsMainImage = (url: string) => {
    setFormData({ ...formData, mainImage: url })
  }

  const getProductMainImage = (product: ProductItem): string | null => {
    if (product.mainImage) return product.mainImage
    try {
      const images = JSON.parse(product.images || '[]')
      return images[0] || null
    } catch {
      return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Products</h1>
          <p className="text-muted-foreground">Manage your product inventory</p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Product
        </Button>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterType || 'all'} onValueChange={(v) => setFilterType(v === 'all' ? '' : v)}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Fragrance Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {fragranceTypes.map((type) => (
                  <SelectItem key={type} value={type}>{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={filterGender || 'all'} onValueChange={(v) => setFilterGender(v === 'all' ? '' : v)}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Genders</SelectItem>
                {genders.map((gender) => (
                  <SelectItem key={gender} value={gender}>{gender}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {(filterType || filterGender || searchQuery) && (
              <Button
                variant="ghost"
                onClick={() => {
                  setFilterType('')
                  setFilterGender('')
                  setSearchQuery('')
                }}
              >
                <X className="mr-2 h-4 w-4" />
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Products Table */}
      <Card>
        <CardContent className="p-0">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b bg-muted/50">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-medium">Product</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Type</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Gender</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Price Range</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Stock</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Rating</th>
                    <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                    <th className="px-4 py-3 text-right text-sm font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredProducts.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">
                        No products found. Click "Add Product" to add your first product.
                      </td>
                    </tr>
                  ) : (
                    filteredProducts.map((product) => {
                      const mainImage = getProductMainImage(product)
                      return (
                        <motion.tr
                          key={product.id}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="hover:bg-muted/50"
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="h-12 w-12 rounded-lg bg-muted flex items-center justify-center overflow-hidden relative">
                                {mainImage ? (
                                  <Image
                                    src={mainImage}
                                    alt={product.nameEn}
                                    fill
                                    className="object-cover"
                                  />
                                ) : (
                                  <Package className="h-6 w-6 text-muted-foreground" />
                                )}
                              </div>
                              <div>
                                <p className="font-medium">{product.name}</p>
                                <p className="text-sm text-muted-foreground">{product.brand}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant="outline">{product.fragranceType}</Badge>
                          </td>
                          <td className="px-4 py-3">{product.gender}</td>
                          <td className="px-4 py-3">
                            {product.variants.length > 0 ? (
                              <div>
                                <p className="font-medium whitespace-nowrap">
                                  ৳{Math.min(...product.variants.map((v) => v.price)).toLocaleString()} - ৳{Math.max(...product.variants.map((v) => v.price)).toLocaleString()}
                                </p>
                                <p className="text-xs text-muted-foreground">
                                  {product.variants.length} variants
                                </p>
                              </div>
                            ) : (
                              <span className="text-muted-foreground">No variants</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <p className={product.stockQuantity < 10 ? 'text-red-600 font-medium' : ''}>
                              {product.stockQuantity}
                            </p>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1">
                              <span className="text-yellow-500">★</span>
                              <span>{product.rating.toFixed(1)}</span>
                              <span className="text-muted-foreground">({product.reviewCount})</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <Badge variant={product.inStock ? 'default' : 'destructive'}>
                              {product.inStock ? 'In Stock' : 'Out of Stock'}
                            </Badge>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex justify-end">
                              <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                  <Button variant="ghost" size="icon">
                                    <MoreVertical className="h-4 w-4" />
                                  </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                  <DropdownMenuItem onClick={() => openEditDialog(product)}>
                                    <Edit className="mr-2 h-4 w-4" />
                                    Edit
                                  </DropdownMenuItem>
                                  <DropdownMenuItem
                                    className="text-red-600"
                                    onClick={() => setDeleteProductId(product.id)}
                                  >
                                    <Trash2 className="mr-2 h-4 w-4" />
                                    Delete
                                  </DropdownMenuItem>
                                </DropdownMenuContent>
                              </DropdownMenu>
                            </div>
                          </td>
                        </motion.tr>
                      )
                    })
                  )}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add/Edit Product Dialog */}
      <Dialog open={isAddDialogOpen || !!editingProduct} onOpenChange={(open) => {
        if (!open) {
          setIsAddDialogOpen(false)
          setEditingProduct(null)
          resetForm()
        }
      }}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingProduct ? 'Edit Product' : 'Add New Product'}</DialogTitle>
            <DialogDescription>
              {editingProduct ? 'Update product information' : 'Fill in the product details'}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            {/* Basic Info */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg border-b pb-2">Basic Information</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Product Name *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g., Oud Royal"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="nameEn">Name (English) *</Label>
                  <Input
                    id="nameEn"
                    value={formData.nameEn}
                    onChange={(e) => setFormData({ ...formData, nameEn: e.target.value })}
                    placeholder="e.g., Oud Royal"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="nameBn">নাম (বাংলা)</Label>
                  <Input
                    id="nameBn"
                    value={formData.nameBn}
                    onChange={(e) => setFormData({ ...formData, nameBn: e.target.value })}
                    placeholder="যেমন: ঊদ রয়্যাল"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="brand">Brand</Label>
                  <Input
                    id="brand"
                    value={formData.brand}
                    onChange={(e) => setFormData({ ...formData, brand: e.target.value })}
                    placeholder="e.g., UBAQ Originals"
                  />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Fragrance Type</Label>
                  <Select value={formData.fragranceType} onValueChange={(v) => setFormData({ ...formData, fragranceType: v })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {fragranceTypes.map((type) => (
                        <SelectItem key={type} value={type}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Gender</Label>
                  <Select value={formData.gender} onValueChange={(v) => setFormData({ ...formData, gender: v })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {genders.map((gender) => (
                        <SelectItem key={gender} value={gender}>{gender}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Season</Label>
                  <Select value={formData.season} onValueChange={(v) => setFormData({ ...formData, season: v })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {seasons.map((season) => (
                        <SelectItem key={season} value={season}>{season}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label>Tier</Label>
                  <Select value={formData.tier} onValueChange={(v) => setFormData({ ...formData, tier: v })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {tiers.map((tier) => (
                        <SelectItem key={tier} value={tier} className="capitalize">{tier}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <Switch
                    id="isOriginal"
                    checked={formData.isOriginal}
                    onCheckedChange={(checked) => setFormData({ ...formData, isOriginal: checked })}
                  />
                  <Label htmlFor="isOriginal">UBAQ Original</Label>
                </div>
                <div className="flex items-center space-x-2 pt-6">
                  <Switch
                    id="isLuxuryBottle"
                    checked={formData.isLuxuryBottle}
                    onCheckedChange={(checked) => setFormData({ ...formData, isLuxuryBottle: checked })}
                  />
                  <Label htmlFor="isLuxuryBottle">Luxury Bottle</Label>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Product description..."
                  rows={3}
                />
              </div>
            </div>

            {/* Fragrance Notes */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg border-b pb-2">Fragrance Notes</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="topNotes">Top Notes</Label>
                  <Input
                    id="topNotes"
                    value={formData.topNotes}
                    onChange={(e) => setFormData({ ...formData, topNotes: e.target.value })}
                    placeholder="e.g., Bergamot, Lemon"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="middleNotes">Middle Notes</Label>
                  <Input
                    id="middleNotes"
                    value={formData.middleNotes}
                    onChange={(e) => setFormData({ ...formData, middleNotes: e.target.value })}
                    placeholder="e.g., Rose, Jasmine"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="baseNotes">Base Notes</Label>
                  <Input
                    id="baseNotes"
                    value={formData.baseNotes}
                    onChange={(e) => setFormData({ ...formData, baseNotes: e.target.value })}
                    placeholder="e.g., Oud, Musk"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Longevity</Label>
                  <Select value={formData.longevity || 'none'} onValueChange={(v) => setFormData({ ...formData, longevity: v === 'none' ? '' : v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select longevity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Not specified</SelectItem>
                      {longevityOptions.map((opt) => (
                        <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Sillage</Label>
                  <Select value={formData.sillage || 'none'} onValueChange={(v) => setFormData({ ...formData, sillage: v === 'none' ? '' : v })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select sillage" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="none">Not specified</SelectItem>
                      {sillageOptions.map((opt) => (
                        <SelectItem key={opt} value={opt}>{opt}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>

            {/* Images Section */}
            <div className="space-y-4">
              <h3 className="font-semibold text-lg border-b pb-2">Product Images</h3>
              
              {/* Upload Section */}
              <div className="space-y-3">
                <Label>Upload New Image</Label>
                <div className="flex gap-2">
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0]
                      if (!file) return
                      
                      setUploading(true)
                      try {
                        const uploadFormData = new FormData()
                        uploadFormData.append('file', file)
                        
                        const response = await fetch('/api/upload', {
                          method: 'POST',
                          body: uploadFormData,
                        })
                        
                        const data = await response.json()
                        if (data.success) {
                          // Add the uploaded image URL to imageUrls
                          setFormData({
                            ...formData,
                            imageUrls: [...formData.imageUrls.filter(u => u.trim()), data.url],
                          })
                          toast({
                            title: 'Success',
                            description: 'Image uploaded successfully',
                          })
                          // Refresh uploaded images list
                          fetchUploadedImages()
                        } else {
                          throw new Error(data.error || 'Upload failed')
                        }
                      } catch (error) {
                        toast({
                          title: 'Error',
                          description: error instanceof Error ? error.message : 'Failed to upload image',
                          variant: 'destructive',
                        })
                      } finally {
                        setUploading(false)
                        e.target.value = ''
                      }
                    }}
                    className="flex-1"
                    disabled={uploading}
                  />
                  <Button type="button" disabled={uploading}>
                    {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">Supported formats: JPEG, PNG, GIF, WebP (max 10MB)</p>
              </div>
              
              {/* Image Browser */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label>Or Select from Uploaded Images</Label>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={fetchUploadedImages}
                    disabled={loadingImages}
                  >
                    {loadingImages ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Refresh'}
                  </Button>
                </div>
                <div className="grid grid-cols-4 gap-2 max-h-40 overflow-y-auto border rounded-lg p-2 bg-muted/30">
                  {uploadedImages.length === 0 ? (
                    <div className="col-span-4 text-center text-muted-foreground text-sm py-4">
                      No uploaded images yet
                    </div>
                  ) : (
                    uploadedImages.map((img, idx) => (
                      <div
                        key={idx}
                        className={`relative aspect-square rounded overflow-hidden cursor-pointer border-2 transition-colors ${
                          formData.imageUrls.includes(img.url) ? 'border-primary' : 'border-transparent hover:border-muted-foreground'
                        }`}
                        onClick={() => {
                          if (!formData.imageUrls.includes(img.url)) {
                            setFormData({
                              ...formData,
                              imageUrls: [...formData.imageUrls.filter(u => u.trim()), img.url],
                            })
                          }
                        }}
                      >
                        <Image
                          src={img.url}
                          alt={img.filename}
                          fill
                          className="object-cover"
                        />
                        {formData.mainImage === img.url && (
                          <div className="absolute top-0 right-0 bg-amber-400 p-0.5">
                            <Star className="h-3 w-3 fill-white text-white" />
                          </div>
                        )}
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Main Image URL */}
              <div className="space-y-2">
                <Label htmlFor="mainImage">Main Image URL</Label>
                <div className="flex gap-2">
                  <Input
                    id="mainImage"
                    value={formData.mainImage}
                    onChange={(e) => setFormData({ ...formData, mainImage: e.target.value })}
                    placeholder="https://example.com/main-image.jpg"
                    className="flex-1"
                  />
                  {formData.mainImage && (
                    <div className="w-16 h-16 rounded border overflow-hidden relative flex-shrink-0">
                      <Image
                        src={formData.mainImage}
                        alt="Main"
                        fill
                        className="object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none'
                        }}
                      />
                    </div>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">This image will be displayed as the primary product image</p>
              </div>

              {/* Additional Image URLs */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Label>Product Images</Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={addImageUrlField}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add URL
                  </Button>
                </div>
                
                {formData.imageUrls.map((url, index) => (
                  <div key={index} className="flex gap-2 items-start">
                    <div className="flex-1 space-y-1">
                      <div className="flex gap-2">
                        <Link2 className="h-4 w-4 mt-3 text-muted-foreground" />
                        <Input
                          value={url}
                          onChange={(e) => updateImageUrl(index, e.target.value)}
                          placeholder="https://example.com/image.jpg or /api/files/filename.jpg"
                          className="flex-1"
                        />
                        {url && (
                          <div className="w-12 h-12 rounded border overflow-hidden relative flex-shrink-0">
                            <Image
                              src={url}
                              alt={`Image ${index + 1}`}
                              fill
                              className="object-cover"
                              onError={(e) => {
                                (e.target as HTMLImageElement).style.display = 'none'
                              }}
                            />
                          </div>
                        )}
                      </div>
                      {url && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          className="ml-6"
                          onClick={() => setAsMainImage(url)}
                        >
                          <Star className={`h-3 w-3 mr-1 ${formData.mainImage === url ? 'fill-amber-400 text-amber-400' : ''}`} />
                          {formData.mainImage === url ? 'Main Image' : 'Set as Main'}
                        </Button>
                      )}
                    </div>
                    {formData.imageUrls.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => removeImageUrlField(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                ))}
                
                <p className="text-xs text-muted-foreground">
                  Upload images above or paste URLs from image hosting services like Imgur, Cloudinary, or your own CDN.
                </p>
              </div>
            </div>

            {/* Variants */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <h3 className="font-semibold text-lg">Variants (Pricing)</h3>
                <div className="flex items-center space-x-2">
                  <Switch
                    id="inStock"
                    checked={formData.inStock}
                    onCheckedChange={(checked) => setFormData({ ...formData, inStock: checked })}
                  />
                  <Label htmlFor="inStock">In Stock</Label>
                </div>
              </div>
              {formData.variants.map((variant, index) => (
                <div key={variant.size} className="grid grid-cols-5 gap-2 items-end">
                  <div className="space-y-2">
                    <Label>Size</Label>
                    <Input value={`${variant.size}ml`} disabled />
                  </div>
                  <div className="space-y-2">
                    <Label>Price (৳)</Label>
                    <Input
                      type="number"
                      value={variant.price || ''}
                      onChange={(e) => {
                        const newVariants = [...formData.variants]
                        newVariants[index].price = parseFloat(e.target.value) || 0
                        setFormData({ ...formData, variants: newVariants })
                      }}
                      placeholder="Price"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>MRP (৳)</Label>
                    <Input
                      type="number"
                      value={variant.mrp || ''}
                      onChange={(e) => {
                        const newVariants = [...formData.variants]
                        newVariants[index].mrp = parseFloat(e.target.value) || 0
                        setFormData({ ...formData, variants: newVariants })
                      }}
                      placeholder="MRP"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Stock</Label>
                    <Input
                      type="number"
                      value={variant.stock || ''}
                      onChange={(e) => {
                        const newVariants = [...formData.variants]
                        newVariants[index].stock = parseInt(e.target.value) || 0
                        setFormData({ ...formData, variants: newVariants })
                      }}
                      placeholder="Stock"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>SKU</Label>
                    <Input
                      value={variant.sku}
                      onChange={(e) => {
                        const newVariants = [...formData.variants]
                        newVariants[index].sku = e.target.value
                        setFormData({ ...formData, variants: newVariants })
                      }}
                      placeholder="SKU"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setIsAddDialogOpen(false)
              setEditingProduct(null)
              resetForm()
            }}>
              Cancel
            </Button>
            <Button onClick={editingProduct ? handleEditProduct : handleAddProduct} disabled={saving}>
              {saving ? 'Saving...' : (editingProduct ? 'Save Changes' : 'Add Product')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteProductId} onOpenChange={(open) => !open && setDeleteProductId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Product</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this product? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteProductId(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteProduct}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
