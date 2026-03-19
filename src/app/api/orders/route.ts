import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { sendEmail } from '@/lib/email'
import { orderConfirmationEmail, adminNewOrderEmail } from '@/lib/email/templates'
import { emailConfig } from '@/lib/email/config'

// Generate order number
function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `ORD-${timestamp}-${random}`
}

// GET - List all orders
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const paymentStatus = searchParams.get('paymentStatus')
    const userId = searchParams.get('userId')
    const search = searchParams.get('search')
    const limit = searchParams.get('limit')
    const offset = searchParams.get('offset')
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    const where: Record<string, unknown> = {}

    if (status) where.status = status
    if (paymentStatus) where.paymentStatus = paymentStatus
    if (userId) where.userId = userId
    if (startDate || endDate) {
      where.createdAt = {}
      if (startDate) where.createdAt = { ...where.createdAt as object, gte: new Date(startDate) }
      if (endDate) where.createdAt = { ...where.createdAt as object, lte: new Date(endDate) }
    }
    if (search) {
      where.OR = [
        { orderNumber: { contains: search } },
        { user: { name: { contains: search } } },
        { user: { email: { contains: search } } },
      ]
    }

    const orders = await db.order.findMany({
      where,
      include: {
        user: {
          select: { id: true, name: true, email: true, phone: true }
        },
        address: true,
        items: {
          include: {
            product: {
              select: { id: true, name: true, nameEn: true, mainImage: true }
            }
          }
        },
      },
      orderBy: { createdAt: 'desc' },
      ...(limit && { take: parseInt(limit) }),
      ...(offset && { skip: parseInt(offset) }),
    })

    const total = await db.order.count({ where })

    return NextResponse.json({
      orders,
      total,
      page: offset && limit ? Math.floor(parseInt(offset) / parseInt(limit)) + 1 : 1,
      totalPages: limit ? Math.ceil(total / parseInt(limit)) : 1,
    })
  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    )
  }
}

// POST - Create new order
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      userId,
      addressId,
      items,
      subtotal,
      discount,
      shippingCost,
      total,
      paymentMethod,
      notes,
      customerInfo, // For guest checkout
    } = body

    // Validate items
    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'Order must have at least one item' },
        { status: 400 }
      )
    }

    const orderNumber = generateOrderNumber()

    const order = await db.order.create({
      data: {
        orderNumber,
        userId: userId || null,
        addressId: addressId || null,
        status: 'pending',
        paymentStatus: 'pending',
        paymentMethod,
        subtotal,
        discount: discount ?? 0,
        shippingCost: shippingCost ?? 0,
        total,
        notes,
        // Store guest customer info
        customerName: customerInfo?.name || null,
        customerEmail: customerInfo?.email || null,
        customerPhone: customerInfo?.phone || null,
        customerAddress: customerInfo?.address || null,
        customerCity: customerInfo?.city || null,
        customerPostalCode: customerInfo?.postalCode || null,
        items: {
          create: items.map((item: { productId: string; variantId: string; productName: string; size: number; price: number; quantity: number; total: number }) => ({
            productId: item.productId,
            variantId: item.variantId,
            productName: item.productName,
            size: item.size,
            price: item.price,
            quantity: item.quantity,
            total: item.total,
          }))
        }
      },
      include: {
        user: {
          select: { id: true, name: true, email: true }
        },
        items: true,
      }
    })
    
    // Send confirmation emails (async, don't wait for response)
    const customerEmail = customerInfo?.email || order.user?.email
    const customerName = customerInfo?.name || order.user?.name || 'Customer'
    
    if (customerEmail) {
      // Send customer confirmation email
      const emailData = {
        orderNumber: order.orderNumber,
        customerName,
        customerEmail,
        customerPhone: customerInfo?.phone || order.user?.phone || '',
        customerAddress: customerInfo?.address || '',
        customerCity: customerInfo?.city || '',
        items: items.map((item: { productName: string; size: number; quantity: number; price: number; total: number }) => ({
          productName: item.productName,
          size: item.size,
          quantity: item.quantity,
          price: item.price,
          total: item.total,
        })),
        subtotal,
        discount: discount ?? 0,
        shippingCost: shippingCost ?? 0,
        total,
        paymentMethod: paymentMethod || 'cod',
        paymentStatus: 'pending',
        orderDate: new Date().toLocaleDateString('en-BD', { 
          year: 'numeric', 
          month: 'long', 
          day: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
        }),
      }
      
      // Send customer email
      const customerEmailContent = orderConfirmationEmail(emailData)
      sendEmail({
        to: customerEmail,
        subject: customerEmailContent.subject,
        html: customerEmailContent.html,
        text: customerEmailContent.text,
      }).catch(err => console.error('Failed to send customer email:', err))
      
      // Send admin notification
      const adminEmailContent = adminNewOrderEmail(emailData)
      sendEmail({
        to: emailConfig.adminEmail,
        subject: adminEmailContent.subject,
        html: adminEmailContent.html,
        text: adminEmailContent.text,
      }).catch(err => console.error('Failed to send admin email:', err))
    }

    return NextResponse.json({ order }, { status: 201 })
  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json(
      { error: 'Failed to create order' },
      { status: 500 }
    )
  }
}
