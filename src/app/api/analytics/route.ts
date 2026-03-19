import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - Get analytics data
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const range = searchParams.get('range') || '30d'

    // Calculate date range
    const now = new Date()
    let startDate = new Date()
    
    switch (range) {
      case '7d':
        startDate.setDate(now.getDate() - 7)
        break
      case '30d':
        startDate.setDate(now.getDate() - 30)
        break
      case '90d':
        startDate.setDate(now.getDate() - 90)
        break
      case '12m':
        startDate.setFullYear(now.getFullYear() - 1)
        break
      default:
        startDate.setDate(now.getDate() - 30)
    }

    // Get total counts
    const [
      totalProducts,
      totalOrders,
      totalCustomers,
      ordersInPeriod,
      previousPeriodOrders,
      deliveredOrders,
      pendingOrders,
    ] = await Promise.all([
      db.product.count(),
      db.order.count(),
      db.user.count({ where: { role: 'customer' } }),
      db.order.findMany({
        where: { createdAt: { gte: startDate } },
        select: { total: true, createdAt: true, status: true }
      }),
      db.order.findMany({
        where: {
          createdAt: {
            gte: new Date(startDate.getTime() - (now.getTime() - startDate.getTime())),
            lt: startDate
          }
        },
        select: { total: true }
      }),
      db.order.count({ where: { status: 'delivered' } }),
      db.order.count({ where: { status: 'pending' } }),
    ])

    // Calculate revenue
    const totalRevenue = ordersInPeriod.reduce((sum, order) => sum + order.total, 0)
    const previousRevenue = previousPeriodOrders.reduce((sum, order) => sum + order.total, 0)
    const revenueGrowth = previousRevenue > 0 
      ? ((totalRevenue - previousRevenue) / previousRevenue) * 100 
      : 0

    const ordersGrowth = previousPeriodOrders.length > 0
      ? ((ordersInPeriod.length - previousPeriodOrders.length) / previousPeriodOrders.length) * 100
      : 0

    // Get recent orders
    const recentOrders = await db.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { id: true, name: true, email: true }
        }
      }
    })

    // Get top products
    const orderItems = await db.orderItem.groupBy({
      by: ['productId'],
      _sum: {
        quantity: true,
        total: true,
      },
      orderBy: {
        _sum: {
          total: 'desc'
        }
      },
      take: 5,
    })

    // Get product names for top products
    const productIds = orderItems.map(item => item.productId)
    const products = await db.product.findMany({
      where: { id: { in: productIds } },
      select: { id: true, name: true, nameEn: true }
    })

    const topProducts = orderItems.map(item => {
      const product = products.find(p => p.id === item.productId)
      return {
        id: item.productId,
        name: product?.nameEn || product?.name || 'Unknown',
        sales: item._sum.quantity || 0,
        revenue: item._sum.total || 0,
      }
    })

    // Calculate stats
    const avgOrderValue = ordersInPeriod.length > 0 
      ? totalRevenue / ordersInPeriod.length 
      : 0

    // Sales by month (last 6 months)
    const sixMonthsAgo = new Date()
    sixMonthsAgo.setMonth(now.getMonth() - 5)
    sixMonthsAgo.setDate(1)
    sixMonthsAgo.setHours(0, 0, 0, 0)

    const monthlyOrders = await db.order.findMany({
      where: {
        createdAt: { gte: sixMonthsAgo },
        status: { not: 'cancelled' }
      },
      select: { total: true, createdAt: true }
    })

    const salesByMonth: Array<{ month: string; revenue: number; orders: number }> = []
    for (let i = 0; i < 6; i++) {
      const monthStart = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const monthEnd = new Date(now.getFullYear(), now.getMonth() - i + 1, 0, 23, 59, 59)
      
      const monthOrders = monthlyOrders.filter(
        o => o.createdAt >= monthStart && o.createdAt <= monthEnd
      )
      
      salesByMonth.unshift({
        month: monthStart.toLocaleString('en', { month: 'short' }),
        revenue: monthOrders.reduce((sum, o) => sum + o.total, 0),
        orders: monthOrders.length,
      })
    }

    // Daily trends (last 7 days)
    const dailyTrends: Array<{ date: string; revenue: number; orders: number }> = []
    for (let i = 6; i >= 0; i--) {
      const dayStart = new Date(now)
      dayStart.setDate(now.getDate() - i)
      dayStart.setHours(0, 0, 0, 0)
      const dayEnd = new Date(dayStart)
      dayEnd.setHours(23, 59, 59, 999)

      const dayOrders = await db.order.findMany({
        where: {
          createdAt: { gte: dayStart, lte: dayEnd },
          status: { not: 'cancelled' }
        },
        select: { total: true }
      })

      dailyTrends.push({
        date: dayStart.toLocaleString('en', { weekday: 'short' }),
        revenue: dayOrders.reduce((sum, o) => sum + o.total, 0),
        orders: dayOrders.length,
      })
    }

    // Category distribution
    const allProducts = await db.product.findMany({
      select: { fragranceType: true }
    })
    
    const categoryCount: Record<string, number> = {}
    allProducts.forEach(p => {
      categoryCount[p.fragranceType] = (categoryCount[p.fragranceType] || 0) + 1
    })

    const topCategories = Object.entries(categoryCount)
      .map(([name, sales]) => ({
        name,
        sales,
        percentage: Math.round((sales / allProducts.length) * 100)
      }))
      .sort((a, b) => b.sales - a.sales)
      .slice(0, 5)

    return NextResponse.json({
      stats: {
        totalRevenue,
        revenueGrowth: Math.round(revenueGrowth * 10) / 10,
        totalOrders,
        ordersGrowth: Math.round(ordersGrowth * 10) / 10,
        totalCustomers,
        customersGrowth: 15.2, // Placeholder - would calculate from previous period
        avgOrderValue: Math.round(avgOrderValue),
        aovGrowth: 3.8, // Placeholder
        conversionRate: 3.2, // Placeholder
        conversionGrowth: 0.5, // Placeholder
        totalProducts,
        pendingOrders,
        deliveredOrders,
      },
      recentOrders: recentOrders.map(o => ({
        id: o.id,
        orderNumber: o.orderNumber,
        customerName: o.user?.name || 'Guest',
        total: o.total,
        status: o.status,
        createdAt: o.createdAt.toISOString(),
      })),
      topProducts,
      salesByMonth,
      recentTrends: {
        daily: dailyTrends,
        weekly: salesByMonth.slice(-4),
      },
      topCategories,
    })
  } catch (error) {
    console.error('Error fetching analytics:', error)
    return NextResponse.json(
      { error: 'Failed to fetch analytics' },
      { status: 500 }
    )
  }
}
