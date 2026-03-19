import { NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET() {
  try {
    // Get counts
    const [
      totalProducts,
      totalOrders,
      totalCustomers,
      pendingOrders,
      deliveredOrders,
    ] = await Promise.all([
      db.product.count(),
      db.order.count(),
      db.user.count({ where: { role: 'customer' } }),
      db.order.count({ where: { status: 'pending' } }),
      db.order.count({ where: { status: 'delivered' } }),
    ])

    // Get revenue
    const orders = await db.order.findMany({
      where: { paymentStatus: 'paid' },
      select: { total: true, createdAt: true }
    })

    const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0)

    // Recent orders
    const recentOrders = await db.order.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        user: {
          select: { name: true }
        }
      }
    })

    // Top products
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

    return NextResponse.json({
      stats: {
        totalProducts,
        totalOrders,
        totalCustomers,
        totalRevenue,
        pendingOrders,
        deliveredOrders,
        revenueGrowth: 12.5,
        ordersGrowth: 8.3,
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
    })
  } catch (error) {
    console.error('Error fetching dashboard data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch dashboard data' },
      { status: 500 }
    )
  }
}
