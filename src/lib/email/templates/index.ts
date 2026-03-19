import { OrderEmailData, WelcomeEmailData, OrderStatusUpdateData } from './config'

// Base email template wrapper
const emailWrapper = (content: string, preview: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>UBAQ Fragrance</title>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      line-height: 1.6;
      margin: 0;
      padding: 0;
      background-color: #f5f5f5;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
    }
    .header {
      background: linear-gradient(135deg, #be185d 0%, #b91c1c 100%);
      padding: 30px;
      text-align: center;
    }
    .header h1 {
      color: #ffffff;
      margin: 0;
      font-size: 28px;
      font-weight: 700;
    }
    .content {
      padding: 30px;
    }
    .footer {
      background-color: #f5f5f5;
      padding: 20px;
      text-align: center;
      font-size: 12px;
      color: #666666;
    }
    .button {
      display: inline-block;
      background: linear-gradient(135deg, #be185d 0%, #b91c1c 100%);
      color: #ffffff !important;
      padding: 12px 30px;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 600;
      margin: 20px 0;
    }
    .divider {
      height: 1px;
      background-color: #e5e5e5;
      margin: 20px 0;
    }
    .item-row {
      display: flex;
      justify-content: space-between;
      padding: 10px 0;
      border-bottom: 1px solid #f0f0f0;
    }
    .total-row {
      display: flex;
      justify-content: space-between;
      padding: 15px 0;
      font-weight: bold;
      font-size: 18px;
    }
    .status-badge {
      display: inline-block;
      padding: 5px 15px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
    }
    .status-processing { background-color: #fef3c7; color: #92400e; }
    .status-shipped { background-color: #dbeafe; color: #1e40af; }
    .status-delivered { background-color: #d1fae5; color: #065f46; }
    .status-cancelled { background-color: #fee2e2; color: #991b1b; }
    table { width: 100%; border-collapse: collapse; }
    td { padding: 8px 0; }
    .text-right { text-align: right; }
    .text-center { text-align: center; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>🌹 UBAQ Fragrance</h1>
    </div>
    <div class="content">
      ${content}
    </div>
    <div class="footer">
      <p>© ${new Date().getFullYear()} UBAQ Fragrance. All rights reserved.</p>
      <p>Dhaka, Bangladesh | support@ubaq.com | +880 1XXX-XXXXXX</p>
      <p style="margin-top: 10px;">
        <a href="#" style="color: #be185d; text-decoration: none;">Privacy Policy</a> |
        <a href="#" style="color: #be185d; text-decoration: none;">Terms of Service</a>
      </p>
    </div>
  </div>
</body>
</html>
`

// Order Confirmation Email
export const orderConfirmationEmail = (data: OrderEmailData): { subject: string; html: string; text: string } => {
  const paymentMethodNames: Record<string, string> = {
    cod: 'Cash on Delivery',
    sslcommerz: 'Online Payment (SSLCommerz)',
    bkash: 'bKash',
    nagad: 'Nagad',
    bank: 'Bank Transfer',
  }
  
  const itemsList = data.items.map(item => `
    <tr>
      <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0;">
        <strong>${item.productName}</strong><br>
        <span style="color: #666; font-size: 14px;">${item.size}ml × ${item.quantity}</span>
      </td>
      <td style="padding: 10px 0; border-bottom: 1px solid #f0f0f0; text-align: right;">
        ৳${item.total.toLocaleString()}
      </td>
    </tr>
  `).join('')
  
  const content = `
    <p style="font-size: 18px;">Thank you for your order, ${data.customerName}!</p>
    <p>Your order has been placed successfully. We'll contact you shortly with updates.</p>
    
    <div style="background-color: #f5f5f5; padding: 15px; border-radius: 8px; margin: 20px 0;">
      <p style="margin: 0;"><strong>Order Number:</strong> ${data.orderNumber}</p>
      <p style="margin: 5px 0 0 0;"><strong>Date:</strong> ${data.orderDate}</p>
    </div>
    
    <h2 style="color: #333; font-size: 18px; margin-top: 30px;">Order Details</h2>
    <table style="width: 100%;">
      ${itemsList}
    </table>
    
    <div class="divider"></div>
    
    <table style="width: 100%;">
      <tr>
        <td>Subtotal</td>
        <td class="text-right">৳${data.subtotal.toLocaleString()}</td>
      </tr>
      ${data.discount > 0 ? `
        <tr style="color: #059669;">
          <td>Discount</td>
          <td class="text-right">-৳${data.discount.toLocaleString()}</td>
        </tr>
      ` : ''}
      <tr>
        <td>Shipping</td>
        <td class="text-right">৳${data.shippingCost.toLocaleString()}</td>
      </tr>
      <tr style="font-size: 18px; font-weight: bold;">
        <td>Total</td>
        <td class="text-right">৳${data.total.toLocaleString()}</td>
      </tr>
    </table>
    
    <h2 style="color: #333; font-size: 18px; margin-top: 30px;">Payment Information</h2>
    <p><strong>Method:</strong> ${paymentMethodNames[data.paymentMethod] || data.paymentMethod}</p>
    <p><strong>Status:</strong> <span style="color: ${data.paymentStatus === 'paid' ? '#059669' : '#d97706'}; text-transform: capitalize;">${data.paymentStatus}</span></p>
    
    <h2 style="color: #333; font-size: 18px; margin-top: 30px;">Shipping Address</h2>
    <p>
      ${data.customerName}<br>
      ${data.customerAddress}<br>
      ${data.customerCity}, Bangladesh<br>
      Phone: ${data.customerPhone}
    </p>
    
    <div class="text-center">
      <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/orders/${data.orderNumber}" class="button">
        Track Your Order
      </a>
    </div>
    
    <p style="color: #666; font-size: 14px; margin-top: 30px;">
      If you have any questions, please contact us at support@ubaq.com or call +880 1XXX-XXXXXX.
    </p>
  `
  
  const text = `
Order Confirmation - UBAQ Fragrance

Thank you for your order, ${data.customerName}!

Order Number: ${data.orderNumber}
Date: ${data.orderDate}

Items:
${data.items.map(item => `- ${item.productName} (${item.size}ml) × ${item.quantity} = ৳${item.total.toLocaleString()}`).join('\n')}

Subtotal: ৳${data.subtotal.toLocaleString()}
${data.discount > 0 ? `Discount: -৳${data.discount.toLocaleString()}\n` : ''}Shipping: ৳${data.shippingCost.toLocaleString()}
Total: ৳${data.total.toLocaleString()}

Payment: ${paymentMethodNames[data.paymentMethod] || data.paymentMethod} (${data.paymentStatus})

Shipping Address:
${data.customerName}
${data.customerAddress}
${data.customerCity}, Bangladesh
Phone: ${data.customerPhone}

Thank you for shopping with UBAQ Fragrance!
  `
  
  return {
    subject: `Order Confirmed - #${data.orderNumber} | UBAQ Fragrance`,
    html: emailWrapper(content, `Order confirmation for ${data.orderNumber}`),
    text,
  }
}

// Welcome Email
export const welcomeEmail = (data: WelcomeEmailData): { subject: string; html: string; text: string } => {
  const content = `
    <h2 style="color: #333; margin-top: 0;">Welcome to UBAQ Fragrance! 🌹</h2>
    <p>Dear ${data.name || 'Valued Customer'},</p>
    <p>Thank you for creating an account with UBAQ Fragrance. You're now part of our exclusive community of fragrance enthusiasts.</p>
    
    <h3 style="color: #333; margin-top: 30px;">What's Next?</h3>
    <ul style="color: #555;">
      <li>Browse our curated collection of premium fragrances</li>
      <li>Get personalized recommendations based on your preferences</li>
      <li>Enjoy exclusive member-only discounts and offers</li>
      <li>Track your orders and manage your wishlist</li>
    </ul>
    
    <div class="text-center">
      <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/shop" class="button">
        Start Shopping
      </a>
    </div>
    
    <h3 style="color: #333; margin-top: 30px;">Exclusive Offer for New Members</h3>
    <p>Use code <strong style="color: #be185d; font-size: 18px;">WELCOME10</strong> for 10% off your first order!</p>
    
    <p style="color: #666; font-size: 14px; margin-top: 30px;">
      If you have any questions, feel free to contact us at support@ubaq.com
    </p>
  `
  
  const text = `
Welcome to UBAQ Fragrance!

Dear ${data.name || 'Valued Customer'},

Thank you for creating an account with UBAQ Fragrance. You're now part of our exclusive community.

What's Next?
- Browse our curated collection of premium fragrances
- Get personalized recommendations
- Enjoy exclusive member-only discounts
- Track your orders and manage your wishlist

Exclusive Offer: Use code WELCOME10 for 10% off your first order!

Start shopping at ${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/shop

Thank you for joining UBAQ Fragrance!
  `
  
  return {
    subject: 'Welcome to UBAQ Fragrance! 🌹',
    html: emailWrapper(content, 'Welcome to UBAQ Fragrance'),
    text,
  }
}

// Order Status Update Email
export const orderStatusUpdateEmail = (data: OrderStatusUpdateData): { subject: string; html: string; text: string } => {
  const statusMessages: Record<string, string> = {
    processing: 'Your order is being processed and will be shipped soon.',
    shipped: 'Great news! Your order has been shipped and is on its way.',
    delivered: 'Your order has been delivered. Enjoy your fragrance!',
    cancelled: 'Your order has been cancelled. If you have questions, please contact us.',
  }
  
  const statusBadgeClasses: Record<string, string> = {
    processing: 'status-processing',
    shipped: 'status-shipped',
    delivered: 'status-delivered',
    cancelled: 'status-cancelled',
  }
  
  const content = `
    <p style="font-size: 18px;">Hello ${data.customerName},</p>
    <p>There's an update on your order <strong>#${data.orderNumber}</strong>.</p>
    
    <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0; text-align: center;">
      <p style="margin: 0; color: #666; font-size: 14px;">Order Status</p>
      <p style="margin: 10px 0 0 0;">
        <span class="status-badge ${statusBadgeClasses[data.status] || ''}">${data.status.toUpperCase()}</span>
      </p>
    </div>
    
    <p>${statusMessages[data.status] || 'Your order status has been updated.'}</p>
    
    ${data.trackingNumber ? `
      <div style="background-color: #dbeafe; padding: 15px; border-radius: 8px; margin: 20px 0;">
        <p style="margin: 0; color: #1e40af;"><strong>Tracking Number:</strong> ${data.trackingNumber}</p>
      </div>
    ` : ''}
    
    ${data.estimatedDelivery ? `
      <p><strong>Estimated Delivery:</strong> ${data.estimatedDelivery}</p>
    ` : ''}
    
    <div class="text-center">
      <a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/orders/${data.orderNumber}" class="button">
        Track Your Order
      </a>
    </div>
    
    <p style="color: #666; font-size: 14px; margin-top: 30px;">
      If you have any questions, please contact us at support@ubaq.com or call +880 1XXX-XXXXXX.
    </p>
  `
  
  const text = `
Order Update - #${data.orderNumber}

Hello ${data.customerName},

Your order status has been updated to: ${data.status.toUpperCase()}

${statusMessages[data.status] || 'Your order status has been updated.'}

${data.trackingNumber ? `Tracking Number: ${data.trackingNumber}` : ''}
${data.estimatedDelivery ? `Estimated Delivery: ${data.estimatedDelivery}` : ''}

Track your order: ${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/orders/${data.orderNumber}

Thank you for shopping with UBAQ Fragrance!
  `
  
  return {
    subject: `Order Update - #${data.orderNumber} | UBAQ Fragrance`,
    html: emailWrapper(content, `Order status update: ${data.status}`),
    text,
  }
}

// Admin New Order Notification
export const adminNewOrderEmail = (data: OrderEmailData): { subject: string; html: string; text: string } => {
  const itemsList = data.items.map(item => `
    <tr>
      <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0;">${item.productName} (${item.size}ml) × ${item.quantity}</td>
      <td style="padding: 8px 0; border-bottom: 1px solid #f0f0f0; text-align: right;">৳${item.total.toLocaleString()}</td>
    </tr>
  `).join('')
  
  const content = `
    <h2 style="color: #333; margin-top: 0;">🛒 New Order Received!</h2>
    
    <div style="background-color: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0;">
      <p style="margin: 0;"><strong>Order Number:</strong> ${data.orderNumber}</p>
      <p style="margin: 5px 0 0 0;"><strong>Total:</strong> ৳${data.total.toLocaleString()}</p>
      <p style="margin: 5px 0 0 0;"><strong>Payment:</strong> ${data.paymentMethod} - ${data.paymentStatus}</p>
    </div>
    
    <h3 style="color: #333;">Customer Details</h3>
    <p>
      <strong>${data.customerName}</strong><br>
      📧 ${data.customerEmail}<br>
      📱 ${data.customerPhone}<br>
      📍 ${data.customerAddress}, ${data.customerCity}
    </p>
    
    <h3 style="color: #333;">Order Items</h3>
    <table style="width: 100%;">
      ${itemsList}
    </table>
    
    <div class="divider"></div>
    
    <p><a href="${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/admin/orders" class="button">View in Admin Panel</a></p>
  `
  
  const text = `
NEW ORDER - ${data.orderNumber}

Customer: ${data.customerName}
Email: ${data.customerEmail}
Phone: ${data.customerPhone}
Address: ${data.customerAddress}, ${data.customerCity}

Items:
${data.items.map(item => `- ${item.productName} (${item.size}ml) × ${item.quantity} = ৳${item.total.toLocaleString()}`).join('\n')}

Total: ৳${data.total.toLocaleString()}
Payment: ${data.paymentMethod} - ${data.paymentStatus}

View in admin: ${process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000'}/admin/orders
  `
  
  return {
    subject: `🛒 New Order #${data.orderNumber} - ৳${data.total.toLocaleString()}`,
    html: emailWrapper(content, `New order ${data.orderNumber}`),
    text,
  }
}
