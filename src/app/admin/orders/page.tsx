'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Search,
  Eye,
  Filter,
  X,
  Package,
  Truck,
  CheckCircle,
  XCircle,
  Clock,
  CreditCard,
  Printer,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { format } from 'date-fns'

// Mock orders data
const mockOrders = [
  {
    id: 'ord_001',
    orderNumber: 'ORD-2024-001',
    customer: {
      name: 'Rahim Ahmed',
      email: 'rahim@example.com',
      phone: '01712345678',
    },
    items: [
      { name: 'Oud Royal', size: 50, quantity: 1, price: 1800 },
      { name: 'Rose Essence', size: 30, quantity: 2, price: 1960 },
    ],
    subtotal: 3760,
    discount: 200,
    shippingCost: 60,
    total: 3620,
    status: 'delivered',
    paymentStatus: 'paid',
    paymentMethod: 'bKash',
    address: {
      street: '123 Main Road',
      city: 'Dhaka',
      district: 'Dhaka',
      postalCode: '1205',
    },
    notes: 'Please call before delivery',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: 'ord_002',
    orderNumber: 'ORD-2024-002',
    customer: {
      name: 'Fatima Begum',
      email: 'fatima@example.com',
      phone: '01812345678',
    },
    items: [
      { name: 'Mystic Night', size: 100, quantity: 1, price: 2400 },
    ],
    subtotal: 2400,
    discount: 0,
    shippingCost: 120,
    total: 2520,
    status: 'shipped',
    paymentStatus: 'pending',
    paymentMethod: 'cod',
    address: {
      street: '45 Park Street',
      city: 'Chittagong',
      district: 'Chittagong',
      postalCode: '4000',
    },
    notes: '',
    createdAt: new Date(Date.now() - 86400000),
    updatedAt: new Date(Date.now() - 86400000),
  },
  {
    id: 'ord_003',
    orderNumber: 'ORD-2024-003',
    customer: {
      name: 'Karim Khan',
      email: 'karim@example.com',
      phone: '01912345678',
    },
    items: [
      { name: 'Ocean Breeze', size: 30, quantity: 3, price: 1950 },
      { name: 'Amber Glow', size: 50, quantity: 1, price: 1650 },
    ],
    subtotal: 3600,
    discount: 360,
    shippingCost: 60,
    total: 3300,
    status: 'processing',
    paymentStatus: 'paid',
    paymentMethod: 'Nagad',
    address: {
      street: '78 Lake View',
      city: 'Dhaka',
      district: 'Dhaka',
      postalCode: '1212',
    },
    notes: 'Gift wrapping needed',
    createdAt: new Date(Date.now() - 172800000),
    updatedAt: new Date(Date.now() - 172800000),
  },
  {
    id: 'ord_004',
    orderNumber: 'ORD-2024-004',
    customer: {
      name: 'Nasreen Akter',
      email: 'nasreen@example.com',
      phone: '01612345678',
    },
    items: [
      { name: 'Citrus Splash', size: 50, quantity: 1, price: 850 },
    ],
    subtotal: 850,
    discount: 0,
    shippingCost: 120,
    total: 970,
    status: 'pending',
    paymentStatus: 'pending',
    paymentMethod: 'cod',
    address: {
      street: '12 College Road',
      city: 'Rajshahi',
      district: 'Rajshahi',
      postalCode: '6000',
    },
    notes: '',
    createdAt: new Date(Date.now() - 259200000),
    updatedAt: new Date(Date.now() - 259200000),
  },
  {
    id: 'ord_005',
    orderNumber: 'ORD-2024-005',
    customer: {
      name: 'Jamal Hossain',
      email: 'jamal@example.com',
      phone: '01512345678',
    },
    items: [
      { name: 'Oud Royal', size: 100, quantity: 1, price: 3200 },
      { name: 'Mystic Night', size: 30, quantity: 2, price: 1700 },
    ],
    subtotal: 4900,
    discount: 490,
    shippingCost: 60,
    total: 4470,
    status: 'cancelled',
    paymentStatus: 'refunded',
    paymentMethod: 'Card',
    address: {
      street: '56 Station Road',
      city: 'Sylhet',
      district: 'Sylhet',
      postalCode: '3100',
    },
    notes: 'Customer requested cancellation',
    createdAt: new Date(Date.now() - 345600000),
    updatedAt: new Date(Date.now() - 345600000),
  },
]

const orderStatuses = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']
const paymentStatuses = ['pending', 'paid', 'failed', 'refunded']

const statusConfig: Record<string, { color: string; icon: typeof Package }> = {
  pending: { color: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400', icon: Clock },
  processing: { color: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400', icon: Package },
  shipped: { color: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400', icon: Truck },
  delivered: { color: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400', icon: CheckCircle },
  cancelled: { color: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400', icon: XCircle },
}

const paymentStatusColors: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
  paid: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
  failed: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
  refunded: 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-400',
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState(mockOrders)
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('')
  const [paymentFilter, setPaymentFilter] = useState<string>('')
  const [selectedOrder, setSelectedOrder] = useState<typeof mockOrders[0] | null>(null)
  const [updatingStatus, setUpdatingStatus] = useState<string>('')

  // Filter orders
  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.phone.includes(searchQuery)
    const matchesStatus = !statusFilter || order.status === statusFilter
    const matchesPayment = !paymentFilter || order.paymentStatus === paymentFilter
    return matchesSearch && matchesStatus && matchesPayment
  })

  const handleUpdateOrderStatus = (orderId: string, newStatus: string) => {
    setOrders(orders.map((order) =>
      order.id === orderId
        ? { ...order, status: newStatus, updatedAt: new Date() }
        : order
    ))
    setSelectedOrder(null)
    setUpdatingStatus('')
  }

  const handleUpdatePaymentStatus = (orderId: string, newStatus: string) => {
    setOrders(orders.map((order) =>
      order.id === orderId
        ? { ...order, paymentStatus: newStatus, updatedAt: new Date() }
        : order
    ))
  }

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === 'pending').length,
    processing: orders.filter((o) => o.status === 'processing').length,
    shipped: orders.filter((o) => o.status === 'shipped').length,
    delivered: orders.filter((o) => o.status === 'delivered').length,
    cancelled: orders.filter((o) => o.status === 'cancelled').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Orders</h1>
        <p className="text-muted-foreground">Manage and track all orders</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 grid-cols-2 md:grid-cols-6">
        {Object.entries(stats).map(([key, value]) => (
          <Card key={key}>
            <CardContent className="p-4">
              <p className="text-2xl font-bold">{value}</p>
              <p className="text-sm text-muted-foreground capitalize">{key}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by order #, customer, phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter || 'all'} onValueChange={(v) => setStatusFilter(v === 'all' ? '' : v)}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Order Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                {orderStatuses.map((status) => (
                  <SelectItem key={status} value={status} className="capitalize">{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={paymentFilter || 'all'} onValueChange={(v) => setPaymentFilter(v === 'all' ? '' : v)}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Payment Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Payments</SelectItem>
                {paymentStatuses.map((status) => (
                  <SelectItem key={status} value={status} className="capitalize">{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {(statusFilter || paymentFilter || searchQuery) && (
              <Button
                variant="ghost"
                onClick={() => {
                  setStatusFilter('')
                  setPaymentFilter('')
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

      {/* Orders Table */}
      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b bg-muted/50">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-medium">Order</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Customer</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Items</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Total</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Payment</th>
                  <th className="px-4 py-3 text-left text-sm font-medium">Date</th>
                  <th className="px-4 py-3 text-right text-sm font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filteredOrders.map((order) => {
                  const StatusIcon = statusConfig[order.status].icon
                  return (
                    <motion.tr
                      key={order.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="hover:bg-muted/50"
                    >
                      <td className="px-4 py-3">
                        <p className="font-medium">{order.orderNumber}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div>
                          <p className="font-medium">{order.customer.name}</p>
                          <p className="text-sm text-muted-foreground">{order.customer.phone}</p>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <p>{order.items.length} items</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium">৳{order.total.toLocaleString()}</p>
                        {order.discount > 0 && (
                          <p className="text-xs text-green-600">-৳{order.discount}</p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <Badge className={statusConfig[order.status].color}>
                          <StatusIcon className="mr-1 h-3 w-3" />
                          {order.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <Badge className={paymentStatusColors[order.paymentStatus]}>
                          {order.paymentStatus}
                        </Badge>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-sm">{format(order.createdAt, 'MMM dd, yyyy')}</p>
                        <p className="text-xs text-muted-foreground">{format(order.createdAt, 'HH:mm')}</p>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setSelectedOrder(order)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </motion.tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Order Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={(open) => !open && setSelectedOrder(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <div>
                <DialogTitle>{selectedOrder?.orderNumber}</DialogTitle>
                <DialogDescription>
                  Placed on {selectedOrder && format(selectedOrder.createdAt, 'MMMM dd, yyyy HH:mm')}
                </DialogDescription>
              </div>
              <Button variant="outline" size="icon">
                <Printer className="h-4 w-4" />
              </Button>
            </div>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-6">
              {/* Status Updates */}
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Order Status</Label>
                  <Select
                    value={updatingStatus || selectedOrder.status}
                    onValueChange={setUpdatingStatus}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {orderStatuses.map((status) => (
                        <SelectItem key={status} value={status} className="capitalize">{status}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Payment Status</Label>
                  <Select
                    value={selectedOrder.paymentStatus}
                    onValueChange={(v) => handleUpdatePaymentStatus(selectedOrder.id, v)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {paymentStatuses.map((status) => (
                        <SelectItem key={status} value={status} className="capitalize">{status}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Customer Info */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Customer Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-muted-foreground">Name</p>
                      <p className="font-medium">{selectedOrder.customer.name}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Phone</p>
                      <p className="font-medium">{selectedOrder.customer.phone}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Email</p>
                      <p className="font-medium">{selectedOrder.customer.email}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Payment Method</p>
                      <p className="font-medium">{selectedOrder.paymentMethod}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Address */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Shipping Address</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">
                    {selectedOrder.address.street}<br />
                    {selectedOrder.address.city}, {selectedOrder.address.district}<br />
                    {selectedOrder.address.postalCode}
                  </p>
                </CardContent>
              </Card>

              {/* Order Items */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm">Order Items</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {selectedOrder.items.map((item, index) => (
                      <div key={index} className="flex justify-between items-center">
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-muted-foreground">{item.size}ml × {item.quantity}</p>
                        </div>
                        <p className="font-medium">৳{(item.price * item.quantity).toLocaleString()}</p>
                      </div>
                    ))}
                  </div>
                  <div className="border-t mt-4 pt-4 space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span>৳{selectedOrder.subtotal.toLocaleString()}</span>
                    </div>
                    {selectedOrder.discount > 0 && (
                      <div className="flex justify-between text-sm text-green-600">
                        <span>Discount</span>
                        <span>-৳{selectedOrder.discount.toLocaleString()}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span>Shipping</span>
                      <span>৳{selectedOrder.shippingCost.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 border-t">
                      <span>Total</span>
                      <span>৳{selectedOrder.total.toLocaleString()}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Notes */}
              {selectedOrder.notes && (
                <div>
                  <Label>Order Notes</Label>
                  <p className="text-sm text-muted-foreground mt-1">{selectedOrder.notes}</p>
                </div>
              )}
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedOrder(null)}>
              Close
            </Button>
            {updatingStatus && selectedOrder && (
              <Button onClick={() => handleUpdateOrderStatus(selectedOrder.id, updatingStatus)}>
                Update Status
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
