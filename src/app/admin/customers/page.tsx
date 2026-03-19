'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  Search,
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
  MoreHorizontal,
  Eye,
  Ban,
  CheckCircle,
  User,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Separator } from '@/components/ui/separator'
import { useLanguageStore } from '@/store'

interface Customer {
  id: string
  email: string
  phone?: string
  name?: string
  role: string
  createdAt: string
  ordersCount: number
  totalSpent: number
  lastOrder?: string
  status: 'active' | 'inactive' | 'blocked'
}

export default function AdminCustomersPage() {
  const { language } = useLanguageStore()
  const [customers, setCustomers] = useState<Customer[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)
  const [detailsDialogOpen, setDetailsDialogOpen] = useState(false)

  useEffect(() => {
    fetchCustomers()
  }, [])

  const fetchCustomers = async () => {
    try {
      const response = await fetch('/api/customers')
      if (response.ok) {
        const data = await response.json()
        setCustomers(data.customers || [])
      } else {
        setCustomers(getMockCustomers())
      }
    } catch (error) {
      console.error('Failed to fetch customers:', error)
      setCustomers(getMockCustomers())
    } finally {
      setLoading(false)
    }
  }

  const getMockCustomers = (): Customer[] => [
    { id: '1', email: 'rahim@example.com', phone: '01712345678', name: 'Rahim Ahmed', role: 'customer', createdAt: new Date(Date.now() - 86400000 * 30).toISOString(), ordersCount: 12, totalSpent: 45000, lastOrder: new Date().toISOString(), status: 'active' },
    { id: '2', email: 'karim@example.com', phone: '01812345678', name: 'Karim Hossain', role: 'customer', createdAt: new Date(Date.now() - 86400000 * 60).toISOString(), ordersCount: 8, totalSpent: 32000, lastOrder: new Date(Date.now() - 86400000 * 2).toISOString(), status: 'active' },
    { id: '3', email: 'fatima@example.com', phone: '01912345678', name: 'Fatima Begum', role: 'customer', createdAt: new Date(Date.now() - 86400000 * 90).toISOString(), ordersCount: 25, totalSpent: 125000, lastOrder: new Date(Date.now() - 86400000).toISOString(), status: 'active' },
    { id: '4', email: 'salim@example.com', phone: '01612345678', name: 'Salim Khan', role: 'customer', createdAt: new Date(Date.now() - 86400000 * 15).toISOString(), ordersCount: 3, totalSpent: 8500, status: 'inactive' },
    { id: '5', email: 'nasreen@example.com', phone: '01512345678', name: 'Nasreen Akter', role: 'customer', createdAt: new Date(Date.now() - 86400000 * 120).toISOString(), ordersCount: 18, totalSpent: 67000, lastOrder: new Date(Date.now() - 86400000 * 5).toISOString(), status: 'active' },
    { id: '6', email: 'kamal@example.com', phone: '01412345678', name: 'Kamal Uddin', role: 'customer', createdAt: new Date(Date.now() - 86400000 * 45).toISOString(), ordersCount: 6, totalSpent: 21000, lastOrder: new Date(Date.now() - 86400000 * 10).toISOString(), status: 'active' },
  ]

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch = 
      customer.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone?.includes(searchQuery)
    return matchesSearch
  })

  const formatCurrency = (amount: number) => {
    const formatted = new Intl.NumberFormat('en-BD', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
    return `৳${formatted}`
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('bn-BD', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  }

  const getStatusColor = (status: string) => {
    const colors: Record<string, string> = {
      active: 'bg-green-500/10 text-green-600',
      inactive: 'bg-yellow-500/10 text-yellow-600',
      blocked: 'bg-red-500/10 text-red-600',
    }
    return colors[status] || 'bg-gray-500/10 text-gray-600'
  }

  const customerStats = {
    total: customers.length,
    active: customers.filter((c) => c.status === 'active').length,
    inactive: customers.filter((c) => c.status === 'inactive').length,
    totalRevenue: customers.reduce((sum, c) => sum + c.totalSpent, 0),
    avgOrderValue: customers.reduce((sum, c) => sum + c.totalSpent, 0) / customers.reduce((sum, c) => sum + c.ordersCount, 0) || 0,
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">{language === 'en' ? 'Customers' : 'গ্রাহক'}</h1>
          <p className="text-muted-foreground">
            {language === 'en' ? 'View and manage customer accounts' : 'গ্রাহক অ্যাকাউন্ট দেখুন এবং পরিচালনা করুন'}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-blue-500/10">
                <User className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{customerStats.total}</p>
                <p className="text-sm text-muted-foreground">{language === 'en' ? 'Total' : 'মোট'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-green-500/10">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{customerStats.active}</p>
                <p className="text-sm text-muted-foreground">{language === 'en' ? 'Active' : 'সক্রিয়'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-yellow-500/10">
                <User className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{customerStats.inactive}</p>
                <p className="text-sm text-muted-foreground">{language === 'en' ? 'Inactive' : 'নিষ্ক্রিয়'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-purple-500/10">
                <ShoppingBag className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{formatCurrency(customerStats.totalRevenue)}</p>
                <p className="text-sm text-muted-foreground">{language === 'en' ? 'Total Spent' : 'মোট খরচ'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-orange-500/10">
                <ShoppingBag className="h-5 w-5 text-orange-600" />
              </div>
              <div>
                <p className="text-2xl font-bold">{formatCurrency(customerStats.avgOrderValue)}</p>
                <p className="text-sm text-muted-foreground">{language === 'en' ? 'Avg. Order' : 'গড় অর্ডার'}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder={language === 'en' ? 'Search by name, email or phone...' : 'নাম, ইমেইল বা ফোন দিয়ে খুঁজুন...'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      {/* Customers Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{language === 'en' ? 'Customer' : 'গ্রাহক'}</TableHead>
                <TableHead>{language === 'en' ? 'Contact' : 'যোগাযোগ'}</TableHead>
                <TableHead>{language === 'en' ? 'Orders' : 'অর্ডার'}</TableHead>
                <TableHead>{language === 'en' ? 'Total Spent' : 'মোট খরচ'}</TableHead>
                <TableHead>{language === 'en' ? 'Status' : 'স্ট্যাটাস'}</TableHead>
                <TableHead>{language === 'en' ? 'Joined' : 'যোগদান'}</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8">
                    {language === 'en' ? 'Loading...' : 'লোড হচ্ছে...'}
                  </TableCell>
                </TableRow>
              ) : filteredCustomers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8">
                    {language === 'en' ? 'No customers found' : 'কোনো গ্রাহক পাওয়া যায়নি'}
                  </TableCell>
                </TableRow>
              ) : (
                filteredCustomers.map((customer) => (
                  <TableRow key={customer.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar>
                          <AvatarFallback className="bg-primary/10 text-primary">
                            {customer.name?.[0] || customer.email[0].toUpperCase()}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium">{customer.name || 'N/A'}</p>
                          <p className="text-sm text-muted-foreground">{customer.email}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {customer.phone && (
                        <p className="text-sm">{customer.phone}</p>
                      )}
                    </TableCell>
                    <TableCell>
                      <p className="font-medium">{customer.ordersCount}</p>
                    </TableCell>
                    <TableCell>
                      <p className="font-medium">{formatCurrency(customer.totalSpent)}</p>
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(customer.status)}>
                        {customer.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <p className="text-sm">{formatDate(customer.createdAt)}</p>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => { setSelectedCustomer(customer); setDetailsDialogOpen(true); }}>
                            <Eye className="mr-2 h-4 w-4" />
                            {language === 'en' ? 'View Details' : 'বিস্তারিত দেখুন'}
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem className="text-red-600">
                            <Ban className="mr-2 h-4 w-4" />
                            {language === 'en' ? 'Block Customer' : 'গ্রাহক ব্লক'}
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Customer Details Dialog */}
      <Dialog open={detailsDialogOpen} onOpenChange={setDetailsDialogOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{language === 'en' ? 'Customer Details' : 'গ্রাহক বিস্তারিত'}</DialogTitle>
          </DialogHeader>
          {selectedCustomer && (
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <Avatar className="h-16 w-16">
                  <AvatarFallback className="bg-primary/10 text-primary text-xl">
                    {selectedCustomer.name?.[0] || selectedCustomer.email[0].toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-xl font-semibold">{selectedCustomer.name || 'N/A'}</h3>
                  <Badge className={getStatusColor(selectedCustomer.status)}>
                    {selectedCustomer.status}
                  </Badge>
                </div>
              </div>

              <Separator />

              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{selectedCustomer.email}</span>
                </div>
                {selectedCustomer.phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 text-muted-foreground" />
                    <span>{selectedCustomer.phone}</span>
                  </div>
                )}
              </div>

              <Separator />

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-2xl font-bold">{selectedCustomer.ordersCount}</p>
                  <p className="text-sm text-muted-foreground">{language === 'en' ? 'Total Orders' : 'মোট অর্ডার'}</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-2xl font-bold">{formatCurrency(selectedCustomer.totalSpent)}</p>
                  <p className="text-sm text-muted-foreground">{language === 'en' ? 'Total Spent' : 'মোট খরচ'}</p>
                </div>
              </div>

              <div className="text-sm text-muted-foreground">
                <p>{language === 'en' ? 'Customer since' : 'গ্রাহক হিসেবে'} {formatDate(selectedCustomer.createdAt)}</p>
                {selectedCustomer.lastOrder && (
                  <p>{language === 'en' ? 'Last order' : 'শেষ অর্ডার'}: {formatDate(selectedCustomer.lastOrder)}</p>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
