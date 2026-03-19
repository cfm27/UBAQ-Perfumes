'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useLanguageStore } from '@/store'

interface AnalyticsData {
  stats: {
    totalRevenue: number
    revenueGrowth: number
    totalOrders: number
    ordersGrowth: number
    totalCustomers: number
    customersGrowth: number
    avgOrderValue: number
    aovGrowth: number
    conversionRate: number
    conversionGrowth: number
  }
  salesByMonth: Array<{ month: string; revenue: number; orders: number }>
  topProducts: Array<{ id: string; name: string; sales: number; revenue: number }>
  topCategories: Array<{ name: string; sales: number; percentage: number }>
  recentTrends: {
    daily: Array<{ date: string; revenue: number; orders: number }>
    weekly: Array<{ week: string; revenue: number; orders: number }>
  }
}

export default function AdminAnalyticsPage() {
  const { language } = useLanguageStore()
  const [data, setData] = useState<AnalyticsData | null>(null)
  const [loading, setLoading] = useState(true)
  const [timeRange, setTimeRange] = useState('30d')

  useEffect(() => {
    fetchAnalytics()
  }, [timeRange])

  const fetchAnalytics = async () => {
    setLoading(true)
    try {
      const response = await fetch(`/api/analytics?range=${timeRange}`)
      if (response.ok) {
        const analyticsData = await response.json()
        setData(analyticsData)
      } else {
        setData(getMockData())
      }
    } catch (error) {
      console.error('Failed to fetch analytics:', error)
      setData(getMockData())
    } finally {
      setLoading(false)
    }
  }

  const getMockData = (): AnalyticsData => ({
    stats: {
      totalRevenue: 2456000,
      revenueGrowth: 12.5,
      totalOrders: 1243,
      ordersGrowth: 8.3,
      totalCustomers: 892,
      customersGrowth: 15.2,
      avgOrderValue: 1975,
      aovGrowth: 3.8,
      conversionRate: 3.2,
      conversionGrowth: -0.5,
    },
    salesByMonth: [
      { month: 'Jan', revenue: 180000, orders: 89 },
      { month: 'Feb', revenue: 195000, orders: 95 },
      { month: 'Mar', revenue: 210000, orders: 102 },
      { month: 'Apr', revenue: 225000, orders: 110 },
      { month: 'May', revenue: 198000, orders: 98 },
      { month: 'Jun', revenue: 248000, orders: 118 },
    ],
    topProducts: [
      { id: '1', name: 'Oud Arabian Nights', sales: 156, revenue: 234000 },
      { id: '2', name: 'Rose Petals', sales: 142, revenue: 198800 },
      { id: '3', name: 'Ocean Breeze', sales: 128, revenue: 166400 },
      { id: '4', name: 'Mystic Woods', sales: 115, revenue: 149500 },
      { id: '5', name: 'Citrus Splash', sales: 98, revenue: 117600 },
    ],
    topCategories: [
      { name: 'Woody', sales: 380, percentage: 32 },
      { name: 'Floral', sales: 295, percentage: 25 },
      { name: 'Citrus', sales: 210, percentage: 18 },
      { name: 'Cool', sales: 175, percentage: 15 },
      { name: 'Oriental', sales: 125, percentage: 10 },
    ],
    recentTrends: {
      daily: [
        { date: 'Mon', revenue: 45000, orders: 22 },
        { date: 'Tue', revenue: 52000, orders: 26 },
        { date: 'Wed', revenue: 48000, orders: 24 },
        { date: 'Thu', revenue: 61000, orders: 31 },
        { date: 'Fri', revenue: 75000, orders: 38 },
        { date: 'Sat', revenue: 82000, orders: 42 },
        { date: 'Sun', revenue: 68000, orders: 35 },
      ],
      weekly: [
        { week: 'W1', revenue: 280000, orders: 140 },
        { week: 'W2', revenue: 310000, orders: 155 },
        { week: 'W3', revenue: 295000, orders: 148 },
        { week: 'W4', revenue: 320000, orders: 160 },
      ],
    },
  })

  const formatCurrency = (amount: number) => {
    const formatted = new Intl.NumberFormat('en-BD', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
    return `৳${formatted}`
  }

  const statCards = data ? [
    {
      title: language === 'en' ? 'Total Revenue' : 'মোট আয়',
      value: formatCurrency(data.stats.totalRevenue),
      change: data.stats.revenueGrowth,
      icon: DollarSign,
      color: 'text-green-600',
      bgColor: 'bg-green-500/10',
    },
    {
      title: language === 'en' ? 'Total Orders' : 'মোট অর্ডার',
      value: data.stats.totalOrders.toLocaleString(),
      change: data.stats.ordersGrowth,
      icon: ShoppingCart,
      color: 'text-blue-600',
      bgColor: 'bg-blue-500/10',
    },
    {
      title: language === 'en' ? 'Total Customers' : 'মোট গ্রাহক',
      value: data.stats.totalCustomers.toLocaleString(),
      change: data.stats.customersGrowth,
      icon: Users,
      color: 'text-purple-600',
      bgColor: 'bg-purple-500/10',
    },
    {
      title: language === 'en' ? 'Avg. Order Value' : 'গড় অর্ডার মূল্য',
      value: formatCurrency(data.stats.avgOrderValue),
      change: data.stats.aovGrowth,
      icon: Package,
      color: 'text-orange-600',
      bgColor: 'bg-orange-500/10',
    },
  ] : []

  const maxRevenue = data?.salesByMonth.reduce((max, m) => Math.max(max, m.revenue), 0) || 1

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-bold">{language === 'en' ? 'Analytics' : 'বিশ্লেষণ'}</h1>
          <p className="text-muted-foreground">
            {language === 'en' ? 'Track your store performance and insights' : 'আপনার দোকানের পারফরম্যান্স এবং ইনসাইট ট্র্যাক করুন'}
          </p>
        </div>
        <Select value={timeRange} onValueChange={setTimeRange}>
          <SelectTrigger className="w-40">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="7d">{language === 'en' ? 'Last 7 days' : 'গত ৭ দিন'}</SelectItem>
            <SelectItem value="30d">{language === 'en' ? 'Last 30 days' : 'গত ৩০ দিন'}</SelectItem>
            <SelectItem value="90d">{language === 'en' ? 'Last 90 days' : 'গত ৯০ দিন'}</SelectItem>
            <SelectItem value="12m">{language === 'en' ? 'Last 12 months' : 'গত ১২ মাস'}</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat, index) => {
          const Icon = stat.icon
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between">
                    <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                      <Icon className={`h-5 w-5 ${stat.color}`} />
                    </div>
                    <div className={`flex items-center gap-1 text-sm ${stat.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {stat.change >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                      {Math.abs(stat.change)}%
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-2xl font-bold">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.title}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>{language === 'en' ? 'Revenue Overview' : 'আয়ের সারসংক্ষেপ'}</CardTitle>
            <CardDescription>{language === 'en' ? 'Monthly revenue trends' : 'মাসিক আয়ের প্রবণতা'}</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                {language === 'en' ? 'Loading...' : 'লোড হচ্ছে...'}
              </div>
            ) : (
              <div className="space-y-4">
                {data?.salesByMonth.map((month, index) => (
                  <div key={month.month} className="flex items-center gap-4">
                    <span className="w-8 text-sm text-muted-foreground">{month.month}</span>
                    <div className="flex-1">
                      <div className="h-8 bg-muted rounded-lg overflow-hidden relative">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(month.revenue / maxRevenue) * 100}%` }}
                          transition={{ delay: index * 0.1, duration: 0.5 }}
                          className="h-full bg-gradient-to-r from-primary/80 to-primary"
                        />
                      </div>
                    </div>
                    <span className="w-24 text-sm font-medium text-right">{formatCurrency(month.revenue)}</span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Daily Trends */}
        <Card>
          <CardHeader>
            <CardTitle>{language === 'en' ? 'Daily Trends' : 'দৈনিক প্রবণতা'}</CardTitle>
            <CardDescription>{language === 'en' ? 'Revenue and orders in the last 7 days' : 'গত ৭ দিনের আয় এবং অর্ডার'}</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                {language === 'en' ? 'Loading...' : 'লোড হচ্ছে...'}
              </div>
            ) : (
              <div className="space-y-4">
                {data?.recentTrends.daily.map((day, index) => (
                  <div key={day.date} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{day.date}</span>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-right">
                        <p className="font-medium">{formatCurrency(day.revenue)}</p>
                        <p className="text-xs text-muted-foreground">{day.orders} orders</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Top Products */}
        <Card>
          <CardHeader>
            <CardTitle>{language === 'en' ? 'Top Products' : 'শীর্ষ পণ্য'}</CardTitle>
            <CardDescription>{language === 'en' ? 'Best performing products' : 'সেরা পারফর্মিং পণ্য'}</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                {language === 'en' ? 'Loading...' : 'লোড হচ্ছে...'}
              </div>
            ) : (
              <div className="space-y-4">
                {data?.topProducts.map((product, index) => (
                  <div key={product.id} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.sales} {language === 'en' ? 'sales' : 'বিক্রয়'}</p>
                    </div>
                    <p className="font-medium">{formatCurrency(product.revenue)}</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Category Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>{language === 'en' ? 'Category Distribution' : 'ক্যাটেগরি বিতরণ'}</CardTitle>
            <CardDescription>{language === 'en' ? 'Sales by fragrance type' : 'ফ্র্যাগ্রেন্স টাইপ অনুযায়ী বিক্রয়'}</CardDescription>
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                {language === 'en' ? 'Loading...' : 'লোড হচ্ছে...'}
              </div>
            ) : (
              <div className="space-y-4">
                {data?.topCategories.map((category) => (
                  <div key={category.name} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{category.name}</span>
                      <span className="text-sm text-muted-foreground">{category.percentage}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${category.percentage}%` }}
                        transition={{ duration: 0.5 }}
                        className="h-full bg-primary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Conversion Stats */}
      <Card>
        <CardHeader>
          <CardTitle>{language === 'en' ? 'Key Metrics' : 'মূল মেট্রিক্স'}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="p-4 bg-muted rounded-lg text-center">
              <p className="text-3xl font-bold text-primary">{data?.stats.conversionRate}%</p>
              <p className="text-sm text-muted-foreground">{language === 'en' ? 'Conversion Rate' : 'রূপান্তর হার'}</p>
            </div>
            <div className="p-4 bg-muted rounded-lg text-center">
              <p className="text-3xl font-bold text-green-600">4.2</p>
              <p className="text-sm text-muted-foreground">{language === 'en' ? 'Avg. Rating' : 'গড় রেটিং'}</p>
            </div>
            <div className="p-4 bg-muted rounded-lg text-center">
              <p className="text-3xl font-bold text-blue-600">23%</p>
              <p className="text-sm text-muted-foreground">{language === 'en' ? 'Return Rate' : 'রিটার্ন হার'}</p>
            </div>
            <div className="p-4 bg-muted rounded-lg text-center">
              <p className="text-3xl font-bold text-purple-600">68%</p>
              <p className="text-sm text-muted-foreground">{language === 'en' ? 'Repeat Customers' : 'পুনরাবৃত্তি গ্রাহক'}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
