'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useLanguageStore, useAuthStore, useCartStore, useWishlistStore } from '@/store'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { 
  User, 
  Package, 
  Heart, 
  CreditCard, 
  Settings, 
  LogOut,
  ShoppingBag,
  MapPin,
  Bell
} from 'lucide-react'
import { motion } from 'framer-motion'
import { formatCurrency } from '@/lib/utils'

// Sample order data
const sampleOrders = [
  {
    id: 'ORD-001',
    date: '2024-01-15',
    status: 'delivered',
    total: 5500,
    items: [
      { name: 'Midnight Rose', size: '50ml', quantity: 1, price: 3500 },
      { name: 'Ocean Breeze', size: '30ml', quantity: 1, price: 1800 },
    ],
  },
  {
    id: 'ORD-002',
    date: '2024-01-20',
    status: 'processing',
    total: 4200,
    items: [
      { name: 'Velvet Night', size: '50ml', quantity: 1, price: 4200 },
    ],
  },
  {
    id: 'ORD-003',
    date: '2024-01-25',
    status: 'pending',
    total: 6800,
    items: [
      { name: 'Royal Oud', size: '50ml', quantity: 1, price: 6800 },
    ],
  },
]

const getStatusColor = (status: string) => {
  switch (status) {
    case 'delivered':
      return 'bg-green-500'
    case 'processing':
      return 'bg-blue-500'
    case 'pending':
      return 'bg-yellow-500'
    case 'cancelled':
      return 'bg-red-500'
    default:
      return 'bg-gray-500'
  }
}

export default function DashboardPage() {
  const { language, t } = useLanguageStore()
  const { user, logout } = useAuthStore()
  const { items: cartItems, getTotal } = useCartStore()
  const { items: wishlistItems } = useWishlistStore()
  const [activeTab, setActiveTab] = useState('overview')

  const handleLogout = () => {
    logout()
    window.location.href = '/'
  }

  const menuItems = [
    { id: 'overview', label: language === 'en' ? 'Overview' : 'ওভারভিউ', icon: User },
    { id: 'orders', label: language === 'en' ? 'Orders' : 'অর্ডার', icon: Package },
    { id: 'wishlist', label: language === 'en' ? 'Wishlist' : 'উইশলিস্ট', icon: Heart },
    { id: 'addresses', label: language === 'en' ? 'Addresses' : 'ঠিকানা', icon: MapPin },
    { id: 'settings', label: language === 'en' ? 'Settings' : 'সেটিংস', icon: Settings },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className="lg:w-64 shrink-0">
              <Card>
                <CardContent className="p-6">
                  {/* User Info */}
                  <div className="flex items-center gap-4 mb-6">
                    <Avatar className="h-16 w-16">
                      <AvatarFallback className="text-lg bg-gradient-to-r from-amber-500 to-rose-500 text-white">
                        {user?.name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-semibold">{user?.name || 'User'}</h3>
                      <p className="text-sm text-muted-foreground">{user?.email}</p>
                    </div>
                  </div>

                  {/* Navigation */}
                  <nav className="space-y-1">
                    {menuItems.map((item) => {
                      const Icon = item.icon
                      return (
                        <Button
                          key={item.id}
                          variant={activeTab === item.id ? 'secondary' : 'ghost'}
                          className="w-full justify-start gap-3"
                          onClick={() => setActiveTab(item.id)}
                        >
                          <Icon className="h-4 w-4" />
                          {item.label}
                        </Button>
                      )
                    })}
                    <Separator className="my-2" />
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-3 text-destructive"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4" />
                      {t('auth.logout')}
                    </Button>
                  </nav>
                </CardContent>
              </Card>
            </aside>

            {/* Main Content */}
            <div className="flex-1">
              {activeTab === 'overview' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <h1 className="text-2xl font-bold">
                    {language === 'en' ? 'Welcome back!' : 'স্বাগতম!'}
                  </h1>

                  {/* Stats */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-full bg-primary/10">
                            <Package className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">
                              {language === 'en' ? 'Total Orders' : 'মোট অর্ডার'}
                            </p>
                            <p className="text-2xl font-bold">{sampleOrders.length}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-full bg-primary/10">
                            <Heart className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">
                              {language === 'en' ? 'Wishlist Items' : 'উইশলিস্ট আইটেম'}
                            </p>
                            <p className="text-2xl font-bold">{wishlistItems.length}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-center gap-4">
                          <div className="p-3 rounded-full bg-primary/10">
                            <ShoppingBag className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <p className="text-sm text-muted-foreground">
                              {language === 'en' ? 'Cart Items' : 'কার্ট আইটেম'}
                            </p>
                            <p className="text-2xl font-bold">{cartItems.length}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  {/* Recent Orders */}
                  <Card>
                    <CardHeader>
                      <CardTitle>{language === 'en' ? 'Recent Orders' : 'সাম্প্রতিক অর্ডার'}</CardTitle>
                      <CardDescription>
                        {language === 'en' ? 'Your latest purchases' : 'আপনার সাম্প্রতিক ক্রয়'}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {sampleOrders.slice(0, 3).map((order) => (
                          <div key={order.id} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                            <div>
                              <p className="font-medium">{order.id}</p>
                              <p className="text-sm text-muted-foreground">{order.date}</p>
                            </div>
                            <div className="text-right">
                              <Badge className={getStatusColor(order.status)}>
                                {order.status}
                              </Badge>
                              <p className="font-medium mt-1">{formatCurrency(order.total)}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <Button variant="outline" className="w-full mt-4" onClick={() => setActiveTab('orders')}>
                        {language === 'en' ? 'View All Orders' : 'সব অর্ডার দেখুন'}
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {activeTab === 'orders' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <h1 className="text-2xl font-bold">
                    {language === 'en' ? 'Order History' : 'অর্ডার ইতিহাস'}
                  </h1>

                  <div className="space-y-4">
                    {sampleOrders.map((order) => (
                      <Card key={order.id}>
                        <CardHeader className="pb-2">
                          <div className="flex items-center justify-between">
                            <div>
                              <CardTitle className="text-lg">{order.id}</CardTitle>
                              <CardDescription>{order.date}</CardDescription>
                            </div>
                            <Badge className={getStatusColor(order.status)}>
                              {order.status}
                            </Badge>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <div className="space-y-2">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="flex justify-between text-sm">
                                <span>{item.name} ({item.size}) × {item.quantity}</span>
                                <span>{formatCurrency(item.price)}</span>
                              </div>
                            ))}
                          </div>
                          <Separator className="my-4" />
                          <div className="flex justify-between font-medium">
                            <span>{language === 'en' ? 'Total' : 'মোট'}</span>
                            <span>{formatCurrency(order.total)}</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </motion.div>
              )}

              {activeTab === 'wishlist' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <h1 className="text-2xl font-bold">
                    {language === 'en' ? 'My Wishlist' : 'আমার উইশলিস্ট'}
                  </h1>

                  {wishlistItems.length === 0 ? (
                    <Card>
                      <CardContent className="p-12 text-center">
                        <Heart className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                        <p className="text-muted-foreground">
                          {language === 'en' 
                            ? 'Your wishlist is empty. Start adding products you love!'
                            : 'আপনার উইশলিস্ট খালি। আপনি যে পণ্য পছন্দ করেন তা যোগ করা শুরু করুন!'}
                        </p>
                        <Button className="mt-4" asChild>
                          <Link href="/shop">{language === 'en' ? 'Browse Products' : 'পণ্য ব্রাউজ করুন'}</Link>
                        </Button>
                      </CardContent>
                    </Card>
                  ) : (
                    <p>Wishlist items: {wishlistItems.length}</p>
                  )}
                </motion.div>
              )}

              {activeTab === 'addresses' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">
                      {language === 'en' ? 'My Addresses' : 'আমার ঠিকানা'}
                    </h1>
                    <Button>
                      {language === 'en' ? 'Add New Address' : 'নতুন ঠিকানা যোগ করুন'}
                    </Button>
                  </div>

                  <Card>
                    <CardContent className="p-12 text-center">
                      <MapPin className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                      <p className="text-muted-foreground">
                        {language === 'en' 
                          ? 'No saved addresses yet.'
                          : 'এখনো কোনো ঠিকানা সংরক্ষিত নেই।'}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              )}

              {activeTab === 'settings' && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <h1 className="text-2xl font-bold">
                    {language === 'en' ? 'Account Settings' : 'অ্যাকাউন্ট সেটিংস'}
                  </h1>

                  <Card>
                    <CardHeader>
                      <CardTitle>{language === 'en' ? 'Profile Information' : 'প্রোফাইল তথ্য'}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <p className="text-sm text-muted-foreground">{language === 'en' ? 'Name' : 'নাম'}</p>
                          <p className="font-medium">{user?.name || 'N/A'}</p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground">{language === 'en' ? 'Email' : 'ইমেইল'}</p>
                          <p className="font-medium">{user?.email || 'N/A'}</p>
                        </div>
                      </div>
                      <Button variant="outline">
                        {language === 'en' ? 'Edit Profile' : 'প্রোফাইল সম্পাদনা'}
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>{language === 'en' ? 'Notifications' : 'নোটিফিকেশন'}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <Bell className="h-5 w-5 text-muted-foreground" />
                          <div>
                            <p className="font-medium">{language === 'en' ? 'Email Notifications' : 'ইমেইল নোটিফিকেশন'}</p>
                            <p className="text-sm text-muted-foreground">
                              {language === 'en' ? 'Receive order updates via email' : 'ইমেইলের মাধ্যমে অর্ডার আপডেট পান'}
                            </p>
                          </div>
                        </div>
                        <Button variant="outline" size="sm">
                          {language === 'en' ? 'Manage' : 'পরিচালনা'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}

// Helper component
function Separator({ className }: { className?: string }) {
  return <div className={`h-px bg-border ${className || ''}`} />
}
