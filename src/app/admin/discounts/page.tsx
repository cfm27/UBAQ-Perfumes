'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Plus,
  Search,
  Edit,
  Trash2,
  MoreVertical,
  Percent,
  Tag,
  Gift,
  Calendar,
  X,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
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
import { Switch } from '@/components/ui/switch'
import { format } from 'date-fns'

// Mock discounts data
interface DiscountItem {
  id: string
  name: string
  nameEn: string
  nameBn: string
  type: 'percentage' | 'fixed' | 'bogo'
  value: number
  code: string
  minPurchase: number | null
  maxDiscount: number | null
  startDate: Date
  endDate: Date
  isActive: boolean
  usedCount: number
}

const mockDiscounts: DiscountItem[] = [
  {
    id: '1',
    name: 'Summer Sale',
    nameEn: 'Summer Sale',
    nameBn: 'সামার সেল',
    type: 'percentage',
    value: 20,
    code: 'SUMMER20',
    minPurchase: 1000,
    maxDiscount: 500,
    startDate: new Date('2024-06-01'),
    endDate: new Date('2024-08-31'),
    isActive: true,
    usedCount: 156,
  },
  {
    id: '2',
    name: 'First Order Discount',
    nameEn: 'First Order Discount',
    nameBn: 'প্রথম অর্ডার ছাড়',
    type: 'percentage',
    value: 10,
    code: 'WELCOME10',
    minPurchase: 500,
    maxDiscount: null,
    startDate: new Date('2024-01-01'),
    endDate: new Date('2024-12-31'),
    isActive: true,
    usedCount: 342,
  },
  {
    id: '3',
    name: 'Flat 200 Off',
    nameEn: 'Flat 200 Off',
    nameBn: '২০০ টাকা ছাড়',
    type: 'fixed',
    value: 200,
    code: 'FLAT200',
    minPurchase: 1500,
    maxDiscount: null,
    startDate: new Date('2024-07-01'),
    endDate: new Date('2024-07-31'),
    isActive: true,
    usedCount: 89,
  },
  {
    id: '4',
    name: 'Buy One Get One',
    nameEn: 'Buy One Get One',
    nameBn: 'একটি কিনুন একটি পান',
    type: 'bogo',
    value: 0,
    code: 'BOGO2024',
    minPurchase: null,
    maxDiscount: null,
    startDate: new Date('2024-06-15'),
    endDate: new Date('2024-07-15'),
    isActive: false,
    usedCount: 45,
  },
  {
    id: '5',
    name: 'Eid Special',
    nameEn: 'Eid Special',
    nameBn: 'ঈদ স্পেশাল',
    type: 'percentage',
    value: 15,
    code: 'EID15',
    minPurchase: 2000,
    maxDiscount: 1000,
    startDate: new Date('2024-04-01'),
    endDate: new Date('2024-04-30'),
    isActive: false,
    usedCount: 234,
  },
]

const discountTypes = ['percentage', 'fixed', 'bogo']

const typeIcons: Record<string, typeof Percent> = {
  percentage: Percent,
  fixed: Tag,
  bogo: Gift,
}

const typeColors: Record<string, string> = {
  percentage: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  fixed: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  bogo: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
}

export default function AdminDiscountsPage() {
  const [discounts, setDiscounts] = useState<DiscountItem[]>(mockDiscounts)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterType, setFilterType] = useState<string>('')
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
  const [editingDiscount, setEditingDiscount] = useState<DiscountItem | null>(null)
  const [deleteDiscountId, setDeleteDiscountId] = useState<string | null>(null)

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    nameEn: '',
    nameBn: '',
    type: 'percentage',
    value: 0,
    code: '',
    minPurchase: '',
    maxDiscount: '',
    startDate: '',
    endDate: '',
    isActive: true,
  })

  // Filter discounts
  const filteredDiscounts = discounts.filter((discount) => {
    const matchesSearch =
      discount.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      discount.code?.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = !filterType || discount.type === filterType
    return matchesSearch && matchesType
  })

  const handleAddDiscount = () => {
    const newDiscount = {
      id: Date.now().toString(),
      name: formData.name,
      nameEn: formData.nameEn,
      nameBn: formData.nameBn,
      type: formData.type as 'percentage' | 'fixed' | 'bogo',
      value: formData.type === 'bogo' ? 0 : formData.value,
      code: formData.code.toUpperCase(),
      minPurchase: formData.minPurchase ? parseFloat(formData.minPurchase) : null,
      maxDiscount: formData.maxDiscount ? parseFloat(formData.maxDiscount) : null,
      startDate: new Date(formData.startDate),
      endDate: new Date(formData.endDate),
      isActive: formData.isActive,
      usedCount: 0,
    }
    setDiscounts([newDiscount, ...discounts])
    setIsAddDialogOpen(false)
    resetForm()
  }

  const handleEditDiscount = () => {
    if (!editingDiscount) return
    setDiscounts(discounts.map((d: DiscountItem) =>
      d.id === editingDiscount.id
        ? {
            ...d,
            name: formData.name,
            nameEn: formData.nameEn,
            nameBn: formData.nameBn,
            type: formData.type as 'percentage' | 'fixed' | 'bogo',
            value: formData.value,
            code: formData.code,
            startDate: new Date(formData.startDate),
            endDate: new Date(formData.endDate),
            minPurchase: formData.minPurchase ? parseFloat(formData.minPurchase) : null,
            maxDiscount: formData.maxDiscount ? parseFloat(formData.maxDiscount) : null,
            isActive: formData.isActive,
          }
        : d
    ))
    setEditingDiscount(null)
    resetForm()
  }

  const handleDeleteDiscount = () => {
    if (!deleteDiscountId) return
    setDiscounts(discounts.filter((d) => d.id !== deleteDiscountId))
    setDeleteDiscountId(null)
  }

  const handleToggleActive = (id: string) => {
    setDiscounts(discounts.map((d) =>
      d.id === id ? { ...d, isActive: !d.isActive } : d
    ))
  }

  const resetForm = () => {
    setFormData({
      name: '',
      nameEn: '',
      nameBn: '',
      type: 'percentage',
      value: 0,
      code: '',
      minPurchase: '',
      maxDiscount: '',
      startDate: '',
      endDate: '',
      isActive: true,
    })
  }

  const openEditDialog = (discount: typeof mockDiscounts[0]) => {
    setEditingDiscount(discount)
    setFormData({
      name: discount.name,
      nameEn: discount.nameEn,
      nameBn: discount.nameBn || '',
      type: discount.type,
      value: discount.value,
      code: discount.code || '',
      minPurchase: discount.minPurchase?.toString() || '',
      maxDiscount: discount.maxDiscount?.toString() || '',
      startDate: format(discount.startDate, 'yyyy-MM-dd'),
      endDate: format(discount.endDate, 'yyyy-MM-dd'),
      isActive: discount.isActive,
    })
  }

  const getDiscountStatus = (discount: typeof mockDiscounts[0]) => {
    const now = new Date()
    if (!discount.isActive) return 'inactive'
    if (now > discount.endDate) return 'expired'
    if (now < discount.startDate) return 'upcoming'
    return 'active'
  }

  const statusColors: Record<string, string> = {
    active: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    inactive: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
    expired: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    upcoming: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Discounts</h1>
          <p className="text-muted-foreground">Manage discount codes and promotional offers</p>
        </div>
        <Button onClick={() => setIsAddDialogOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Create Discount
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-green-100 dark:bg-green-900/30 p-2">
                <Percent className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{discounts.filter(d => getDiscountStatus(d) === 'active').length}</p>
                <p className="text-sm text-muted-foreground">Active</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-blue-100 dark:bg-blue-900/30 p-2">
                <Calendar className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{discounts.filter(d => getDiscountStatus(d) === 'upcoming').length}</p>
                <p className="text-sm text-muted-foreground">Upcoming</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-red-100 dark:bg-red-900/30 p-2">
                <X className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{discounts.filter(d => getDiscountStatus(d) === 'expired').length}</p>
                <p className="text-sm text-muted-foreground">Expired</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-purple-100 dark:bg-purple-900/30 p-2">
                <Tag className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{discounts.reduce((sum, d) => sum + d.usedCount, 0)}</p>
                <p className="text-sm text-muted-foreground">Total Used</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search discounts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={filterType || 'all'} onValueChange={(v) => setFilterType(v === 'all' ? '' : v)}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Discount Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                {discountTypes.map((type) => (
                  <SelectItem key={type} value={type} className="capitalize">{type}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {filterType && (
              <Button variant="ghost" onClick={() => setFilterType('')}>
                <X className="mr-2 h-4 w-4" />
                Clear
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Discounts Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredDiscounts.map((discount) => {
          const TypeIcon = typeIcons[discount.type]
          const status = getDiscountStatus(discount)
          return (
            <motion.div
              key={discount.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className={status === 'active' ? 'border-green-500/50' : ''}>
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`rounded-lg p-2 ${typeColors[discount.type]}`}>
                        <TypeIcon className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{discount.name}</CardTitle>
                        <CardDescription>
                          {discount.code && (
                            <code className="bg-muted px-2 py-0.5 rounded text-sm">
                              {discount.code}
                            </code>
                          )}
                        </CardDescription>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => openEditDialog(discount)}>
                          <Edit className="mr-2 h-4 w-4" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleToggleActive(discount.id)}>
                          {discount.isActive ? (
                            <>
                              <X className="mr-2 h-4 w-4" />
                              Deactivate
                            </>
                          ) : (
                            <>
                              <Percent className="mr-2 h-4 w-4" />
                              Activate
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          className="text-red-600"
                          onClick={() => setDeleteDiscountId(discount.id)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {/* Type and Value */}
                    <div className="flex items-center justify-between">
                      <Badge className={typeColors[discount.type]} variant="secondary">
                        {discount.type === 'percentage' && `${discount.value}% off`}
                        {discount.type === 'fixed' && `৳${discount.value} off`}
                        {discount.type === 'bogo' && 'Buy 1 Get 1'}
                      </Badge>
                      <Badge className={statusColors[status]}>
                        {status}
                      </Badge>
                    </div>

                    {/* Details */}
                    <div className="text-sm space-y-1 text-muted-foreground">
                      {discount.minPurchase && (
                        <p>Min. purchase: ৳{discount.minPurchase}</p>
                      )}
                      {discount.maxDiscount && (
                        <p>Max. discount: ৳{discount.maxDiscount}</p>
                      )}
                      <p>
                        Valid: {format(discount.startDate, 'MMM dd')} - {format(discount.endDate, 'MMM dd, yyyy')}
                      </p>
                    </div>

                    {/* Usage */}
                    <div className="pt-2 border-t">
                      <p className="text-sm">
                        Used <span className="font-semibold">{discount.usedCount}</span> times
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Add/Edit Discount Dialog */}
      <Dialog open={isAddDialogOpen || !!editingDiscount} onOpenChange={(open) => {
        if (!open) {
          setIsAddDialogOpen(false)
          setEditingDiscount(null)
          resetForm()
        }
      }}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{editingDiscount ? 'Edit Discount' : 'Create New Discount'}</DialogTitle>
            <DialogDescription>
              {editingDiscount ? 'Update discount details' : 'Create a new discount code or promotion'}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Discount Name</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Summer Sale"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nameBn">নাম (বাংলা)</Label>
                <Input
                  id="nameBn"
                  value={formData.nameBn}
                  onChange={(e) => setFormData({ ...formData, nameBn: e.target.value })}
                  placeholder="যেমন: সামার সেল"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Discount Type</Label>
                <Select value={formData.type} onValueChange={(v) => setFormData({ ...formData, type: v })}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="percentage">Percentage Off</SelectItem>
                    <SelectItem value="fixed">Fixed Amount Off</SelectItem>
                    <SelectItem value="bogo">Buy One Get One</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {formData.type !== 'bogo' && (
                <div className="space-y-2">
                  <Label>Value</Label>
                  <div className="relative">
                    <Input
                      type="number"
                      value={formData.value || ''}
                      onChange={(e) => setFormData({ ...formData, value: parseFloat(e.target.value) || 0 })}
                      placeholder={formData.type === 'percentage' ? '20' : '200'}
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                      {formData.type === 'percentage' ? '%' : '৳'}
                    </span>
                  </div>
                </div>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="code">Discount Code</Label>
              <Input
                id="code"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                placeholder="e.g., SUMMER20"
                className="uppercase"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="minPurchase">Min. Purchase (৳)</Label>
                <Input
                  id="minPurchase"
                  type="number"
                  value={formData.minPurchase}
                  onChange={(e) => setFormData({ ...formData, minPurchase: e.target.value })}
                  placeholder="e.g., 1000"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="maxDiscount">Max. Discount (৳)</Label>
                <Input
                  id="maxDiscount"
                  type="number"
                  value={formData.maxDiscount}
                  onChange={(e) => setFormData({ ...formData, maxDiscount: e.target.value })}
                  placeholder="e.g., 500"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Start Date</Label>
                <Input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label>End Date</Label>
                <Input
                  type="date"
                  value={formData.endDate}
                  onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                />
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div>
                <p className="font-medium">Active Status</p>
                <p className="text-sm text-muted-foreground">Enable or disable this discount</p>
              </div>
              <Switch
                checked={formData.isActive}
                onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => {
              setIsAddDialogOpen(false)
              setEditingDiscount(null)
              resetForm()
            }}>
              Cancel
            </Button>
            <Button onClick={editingDiscount ? handleEditDiscount : handleAddDiscount}>
              {editingDiscount ? 'Save Changes' : 'Create Discount'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={!!deleteDiscountId} onOpenChange={(open) => !open && setDeleteDiscountId(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete Discount</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this discount? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteDiscountId(null)}>
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDeleteDiscount}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
