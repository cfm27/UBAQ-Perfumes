import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

// GET - List all customers
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const limit = searchParams.get('limit')
    const offset = searchParams.get('offset')

    const where: Record<string, unknown> = {
      role: 'customer'
    }

    if (search) {
      where.OR = [
        { name: { contains: search } },
        { email: { contains: search } },
        { phone: { contains: search } },
      ]
    }

    const users = await db.user.findMany({
      where,
      select: {
        id: true,
        email: true,
        phone: true,
        name: true,
        role: true,
        createdAt: true,
        orders: {
          select: {
            total: true,
            createdAt: true,
            status: true,
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      ...(limit && { take: parseInt(limit) }),
      ...(offset && { skip: parseInt(offset) }),
    })

    // Calculate customer stats
    const customers = users.map(user => {
      const orders = user.orders || []
      const totalSpent = orders.reduce((sum, o) => sum + o.total, 0)
      const ordersCount = orders.length
      const lastOrder = orders.length > 0 
        ? orders.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())[0].createdAt
        : null
      
      const hasRecentOrder = orders.some(o => {
        const orderDate = new Date(o.createdAt)
        const thirtyDaysAgo = new Date()
        thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)
        return orderDate >= thirtyDaysAgo
      })

      return {
        id: user.id,
        email: user.email,
        phone: user.phone,
        name: user.name,
        role: user.role,
        createdAt: user.createdAt.toISOString(),
        ordersCount,
        totalSpent,
        lastOrder,
        status: hasRecentOrder ? 'active' : 'inactive',
      }
    })

    const total = await db.user.count({ where: { role: 'customer' } })

    return NextResponse.json({
      customers,
      total,
      page: offset && limit ? Math.floor(parseInt(offset) / parseInt(limit)) + 1 : 1,
      totalPages: limit ? Math.ceil(total / parseInt(limit)) : 1,
    })
  } catch (error) {
    console.error('Error fetching customers:', error)
    return NextResponse.json(
      { error: 'Failed to fetch customers' },
      { status: 500 }
    )
  }
}
