'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ShoppingBag,
  Tag,
  CreditCard,
  Truck,
  MapPin,
  Phone,
  User,
  Mail,
  ChevronRight,
  CheckCircle,
  XCircle,
  Loader2,
  Wallet,
} from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { useCartStore, useDiscountStore, useLanguageStore, useAuthStore } from '@/store'

const districts = [
  'Dhaka', 'Chittagong', 'Khulna', 'Rajshahi', 'Sylhet', 'Rangpur', 'Barisal', 'Comilla',
  'Gazipur', 'Narayanganj', 'Bogra', 'Mymensingh', 'Cox\'s Bazar', 'Jessore', 'Dinajpur',
]

const shippingRates: Record<string, number> = {
  Dhaka: 60,
  Gazipur: 60,
  Narayanganj: 60,
  default: 120,
}

export default function CheckoutPage() {
  const { language } = useLanguageStore()
  const { items, getTotal, clearCart } = useCartStore()
  const { appliedDiscount, applyDiscount, removeDiscount, getDiscountAmount, isLoading: discountLoading, error: discountError } = useDiscountStore()
  const { user, isAuthenticated } = useAuthStore()
  
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderSuccess, setOrderSuccess] = useState(false)
  const [orderNumber, setOrderNumber] = useState('')
  const [orderId, setOrderId] = useState('')
  const [paymentProcessing, setPaymentProcessing] = useState(false)
  
  const [discountCode, setDiscountCode] = useState('')
  const [shippingCost, setShippingCost] = useState(60)
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: '',
    city: 'Dhaka',
    postalCode: '',
    notes: '',
    paymentMethod: 'cod',
  })

  const [formErrors, setFormErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (isAuthenticated && user) {
      setFormData(prev => ({
        ...prev,
        name: user.name || prev.name,
        email: user.email || prev.email,
      }))
    }
  }, [isAuthenticated, user])

  useEffect(() => {
    // Update shipping cost based on city
    const cost = shippingRates[formData.city] || shippingRates.default
    setShippingCost(cost)
  }, [formData.city])

  const subtotal = getTotal()
  const discountAmount = getDiscountAmount(subtotal)
  const total = subtotal - discountAmount + shippingCost

  const handleApplyDiscount = async () => {
    if (!discountCode.trim()) return
    await applyDiscount(discountCode, subtotal)
  }

  const validateForm = () => {
    const errors: Record<string, string> = {}
    
    if (!formData.name.trim()) {
      errors.name = language === 'en' ? 'Name is required' : 'নাম প্রয়োজন'
    }
    if (!formData.email.trim()) {
      errors.email = language === 'en' ? 'Email is required' : 'ইমেইল প্রয়োজন'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errors.email = language === 'en' ? 'Invalid email' : 'অবৈধ ইমেইল'
    }
    if (!formData.phone.trim()) {
      errors.phone = language === 'en' ? 'Phone is required' : 'ফোন প্রয়োজন'
    } else if (!/^01[3-9]\d{8}$/.test(formData.phone)) {
      errors.phone = language === 'en' ? 'Invalid phone number' : 'অবৈধ ফোন নম্বর'
    }
    if (!formData.address.trim()) {
      errors.address = language === 'en' ? 'Address is required' : 'ঠিকানা প্রয়োজন'
    }
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleSubmit = async () => {
    if (!validateForm()) return
    
    setIsSubmitting(true)
    
    try {
      const orderData = {
        userId: user?.id || null,
        items: items.map(item => ({
          productId: item.productId,
          variantId: item.variantId,
          productName: item.product.nameEn,
          size: item.variant.size,
          price: item.variant.price,
          quantity: item.quantity,
          total: item.variant.price * item.quantity,
        })),
        subtotal,
        discount: discountAmount,
        shippingCost,
        total,
        paymentMethod: formData.paymentMethod,
        notes: formData.notes,
        customerInfo: {
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode,
        },
      }

      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData),
      })

      const data = await response.json()

      if (response.ok) {
        setOrderNumber(data.order.orderNumber)
        setOrderId(data.order.id)
        
        // Handle online payment methods (SSLCommerz only)
        if (formData.paymentMethod === 'sslcommerz') {
          setPaymentProcessing(true)
          
          // Initiate payment
          const paymentResponse = await fetch('/api/payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              orderId: data.order.id,
              total: total,
              customerInfo: {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                address: formData.address,
                city: formData.city,
              },
            }),
          })
          
          const paymentData = await paymentResponse.json()
          
          if (paymentData.success && paymentData.paymentUrl) {
            // Redirect to payment gateway
            window.location.href = paymentData.paymentUrl
            return
          } else {
            // Payment initiation failed, show error
            alert(paymentData.error || 'Payment initiation failed. Please try again.')
            setPaymentProcessing(false)
          }
        } else {
          // COD or bKash Manual - just show success
          clearCart()
          removeDiscount()
          setOrderSuccess(true)
        }
      } else {
        alert(data.error || 'Failed to place order')
      }
    } catch (error) {
      console.error('Order submission error:', error)
      alert('Failed to place order. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const formatCurrency = (amount: number) => {
    const formatted = new Intl.NumberFormat('en-BD', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount)
    return `৳${formatted}`
  }

  if (orderSuccess) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full"
        >
          <Card className="text-center p-8">
            <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-500/10 flex items-center justify-center">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <h1 className="text-2xl font-bold mb-2">
              {language === 'en' ? 'Order Placed Successfully!' : 'অর্ডার সফলভাবে সম্পন্ন হয়েছে!'}
            </h1>
            <p className="text-muted-foreground mb-4">
              {language === 'en' 
                ? 'Thank you for your order. We will contact you shortly.'
                : 'আপনার অর্ডারের জন্য ধন্যবাদ। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।'}
            </p>
            <p className="text-lg font-medium mb-6">
              {language === 'en' ? 'Order Number:' : 'অর্ডার নম্বর:'} <span className="text-primary">{orderNumber}</span>
            </p>
            <div className="flex gap-3 justify-center">
              <Button asChild variant="outline">
                <Link href="/shop">
                  {language === 'en' ? 'Continue Shopping' : 'কেনাকাটা চালিয়ে যান'}
                </Link>
              </Button>
              <Button asChild>
                <Link href="/">
                  {language === 'en' ? 'Go to Home' : 'হোমে যান'}
                </Link>
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center p-8">
          <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h1 className="text-2xl font-bold mb-2">
            {language === 'en' ? 'Your cart is empty' : 'আপনার কার্ট খালি'}
          </h1>
          <p className="text-muted-foreground mb-6">
            {language === 'en' 
              ? 'Add some products to your cart to checkout.'
              : 'চেকআউট করতে আপনার কার্টে কিছু পণ্য যোগ করুন।'}
          </p>
          <Button asChild>
            <Link href="/shop">
              {language === 'en' ? 'Browse Products' : 'পণ্য ব্রাউজ করুন'}
            </Link>
          </Button>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container max-w-6xl mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground">{language === 'en' ? 'Home' : 'হোম'}</Link>
          <ChevronRight className="h-4 w-4" />
          <span className="text-foreground">{language === 'en' ? 'Checkout' : 'চেকআউট'}</span>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center font-medium ${
                s <= step ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
              }`}>
                {s}
              </div>
              <span className={`ml-2 text-sm hidden sm:inline ${s <= step ? 'text-foreground' : 'text-muted-foreground'}`}>
                {s === 1 ? (language === 'en' ? 'Cart' : 'কার্ট') : 
                 s === 2 ? (language === 'en' ? 'Details' : 'বিবরণ') : 
                 (language === 'en' ? 'Payment' : 'পেমেন্ট')}
              </span>
              {s < 3 && <div className={`w-12 sm:w-24 h-0.5 mx-4 ${s < step ? 'bg-primary' : 'bg-muted'}`} />}
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <ShoppingBag className="h-5 w-5" />
                      {language === 'en' ? 'Order Summary' : 'অর্ডার সারসংক্ষেপ'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {items.map((item) => (
                      <div key={`${item.productId}-${item.variantId}`} className="flex gap-4 py-4 border-b last:border-0">
                        <div className="w-16 h-16 rounded-lg bg-muted flex items-center justify-center">
                          <ShoppingBag className="h-6 w-6 text-muted-foreground" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium">{item.product.nameEn}</p>
                          <p className="text-sm text-muted-foreground">{item.variant.size}ml</p>
                          <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-medium">{formatCurrency(item.variant.price * item.quantity)}</p>
                      </div>
                    ))}
                    
                    {/* Discount Code */}
                    <div className="pt-4">
                      <Label className="flex items-center gap-2 mb-2">
                        <Tag className="h-4 w-4" />
                        {language === 'en' ? 'Discount Code' : 'ডিসকাউন্ট কোড'}
                      </Label>
                      {appliedDiscount ? (
                        <div className="flex items-center gap-2 p-3 bg-green-500/10 rounded-lg">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          <span className="flex-1 font-medium text-green-600">{appliedDiscount.code}</span>
                          <Button variant="ghost" size="sm" onClick={removeDiscount}>
                            <XCircle className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <Input
                            value={discountCode}
                            onChange={(e) => setDiscountCode(e.target.value.toUpperCase())}
                            placeholder={language === 'en' ? 'Enter code' : 'কোড লিখুন'}
                            className="flex-1"
                          />
                          <Button onClick={handleApplyDiscount} disabled={discountLoading || !discountCode.trim()}>
                            {discountLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : (language === 'en' ? 'Apply' : 'প্রয়োগ')}
                          </Button>
                        </div>
                      )}
                      {discountError && (
                        <p className="text-sm text-red-600 mt-1">{discountError}</p>
                      )}
                    </div>

                    <Button className="w-full" onClick={() => setStep(2)}>
                      {language === 'en' ? 'Continue to Checkout' : 'চেকআউটে এগিয়ে যান'}
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {/* Contact Info */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <User className="h-5 w-5" />
                      {language === 'en' ? 'Contact Information' : 'যোগাযোগের তথ্য'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="name">{language === 'en' ? 'Full Name' : 'পুরো নাম'}</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder={language === 'en' ? 'Enter your name' : 'আপনার নাম লিখুন'}
                        />
                        {formErrors.name && <p className="text-sm text-red-600">{formErrors.name}</p>}
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">{language === 'en' ? 'Phone Number' : 'ফোন নম্বর'}</Label>
                        <Input
                          id="phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="01XXXXXXXXX"
                        />
                        {formErrors.phone && <p className="text-sm text-red-600">{formErrors.phone}</p>}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">{language === 'en' ? 'Email Address' : 'ইমেইল ঠিকানা'}</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="email@example.com"
                          className="pl-10"
                        />
                      </div>
                      {formErrors.email && <p className="text-sm text-red-600">{formErrors.email}</p>}
                    </div>
                  </CardContent>
                </Card>

                {/* Shipping Address */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      {language === 'en' ? 'Shipping Address' : 'শিপিং ঠিকানা'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="address">{language === 'en' ? 'Street Address' : 'রাস্তার ঠিকানা'}</Label>
                      <Textarea
                        id="address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        placeholder={language === 'en' ? 'Enter your full address' : 'আপনার সম্পূর্ণ ঠিকানা লিখুন'}
                        rows={3}
                      />
                      {formErrors.address && <p className="text-sm text-red-600">{formErrors.address}</p>}
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <div className="space-y-2">
                        <Label htmlFor="city">{language === 'en' ? 'City/District' : 'শহর/জেলা'}</Label>
                        <select
                          id="city"
                          value={formData.city}
                          onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                          className="w-full h-10 px-3 rounded-md border border-input bg-background"
                        >
                          {districts.map((district) => (
                            <option key={district} value={district}>{district}</option>
                          ))}
                        </select>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="postalCode">{language === 'en' ? 'Postal Code' : 'পোস্টাল কোড'}</Label>
                        <Input
                          id="postalCode"
                          value={formData.postalCode}
                          onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                          placeholder={language === 'en' ? 'Optional' : 'ঐচ্ছিক'}
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(1)}>
                    {language === 'en' ? 'Back' : 'পেছনে'}
                  </Button>
                  <Button className="flex-1" onClick={() => setStep(3)}>
                    {language === 'en' ? 'Continue to Payment' : 'পেমেন্টে এগিয়ে যান'}
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                {/* Payment Method */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <CreditCard className="h-5 w-5" />
                      {language === 'en' ? 'Payment Method' : 'পেমেন্ট পদ্ধতি'}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <RadioGroup
                      value={formData.paymentMethod}
                      onValueChange={(v) => setFormData({ ...formData, paymentMethod: v })}
                      className="space-y-4"
                    >
                      <div className="flex items-center space-x-3 p-4 border rounded-lg">
                        <RadioGroupItem value="cod" id="cod" />
                        <Label htmlFor="cod" className="flex-1 cursor-pointer">
                          <span className="font-medium">Cash on Delivery (COD)</span>
                          <p className="text-sm text-muted-foreground">
                            {language === 'en' ? 'Pay when you receive the order' : 'অর্ডার প্রাপ্তির সময় পেমেন্ট করুন'}
                          </p>
                        </Label>
                        <Badge variant="secondary">{language === 'en' ? 'Most Popular' : 'সবচেয়ে জনপ্রিয়'}</Badge>
                      </div>
                      <div className="flex items-center space-x-3 p-4 border rounded-lg">
                        <RadioGroupItem value="bkash_manual" id="bkash_manual" />
                        <Label htmlFor="bkash_manual" className="flex-1 cursor-pointer">
                          <span className="font-medium">bKash Payment</span>
                          <p className="text-sm text-muted-foreground">
                            {language === 'en' ? 'Send money to our bKash number' : 'আমাদের বিকাশ নম্বরে টাকা পাঠান'}
                          </p>
                        </Label>
                        <Badge variant="outline" className="bg-pink-50 text-pink-700 border-pink-200">bKash</Badge>
                      </div>
                      <div className="flex items-center space-x-3 p-4 border rounded-lg opacity-50">
                        <RadioGroupItem value="sslcommerz" id="sslcommerz" disabled />
                        <Label htmlFor="sslcommerz" className="flex-1 cursor-pointer">
                          <span className="font-medium">Online Payment (SSLCommerz)</span>
                          <p className="text-sm text-muted-foreground">
                            {language === 'en' ? 'Requires business verification' : 'ব্যবসায়িক যাচাইকরণ প্রয়োজন'}
                          </p>
                        </Label>
                        <Badge variant="outline">{language === 'en' ? 'Coming Soon' : 'শীঘ্রই আসছে'}</Badge>
                      </div>
                    </RadioGroup>
                  </CardContent>
                </Card>

                {/* bKash Payment Instructions */}
                {formData.paymentMethod === 'bkash_manual' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                  >
                    <Card className="border-pink-200 bg-pink-50 dark:bg-pink-950/20">
                      <CardHeader>
                        <CardTitle className="text-pink-700 dark:text-pink-400 flex items-center gap-2">
                          <span className="text-2xl">📱</span>
                          bKash Payment Instructions
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="bg-white dark:bg-gray-800 p-4 rounded-lg text-center">
                          <p className="text-sm text-muted-foreground mb-2">
                            {language === 'en' ? 'Send exact amount to:' : 'সঠিক পরিমাণ পাঠান:'}
                          </p>
                          <p className="text-3xl font-bold text-pink-600">01XXXXXXXXX</p>
                          <p className="text-sm text-muted-foreground mt-2">
                            {language === 'en' ? '(Update this number in Admin Settings)' : '(অ্যাডমিন সেটিংসে এই নম্বর আপডেট করুন)'}
                          </p>
                        </div>
                        <div className="space-y-2 text-sm">
                          <p className="font-medium">{language === 'en' ? 'Steps:' : 'ধাপসমূহ:'}</p>
                          <ol className="list-decimal list-inside space-y-1 text-muted-foreground">
                            <li>{language === 'en' ? 'Open bKash App or dial *247#' : 'bKash অ্যাপ খুলুন বা *247# ডায়াল করুন'}</li>
                            <li>{language === 'en' ? 'Select "Send Money"' : '"Send Money" নির্বাচন করুন'}</li>
                            <li>{language === 'en' ? `Enter amount: ৳${total.toLocaleString()}` : `পরিমাণ লিখুন: ৳${total.toLocaleString()}`}</li>
                            <li>{language === 'en' ? 'Enter reference: Your Order Number' : 'রেফারেন্সে: আপনার অর্ডার নম্বর'}</li>
                          </ol>
                        </div>
                        <div className="bg-amber-50 dark:bg-amber-950/20 p-3 rounded-lg text-sm">
                          <p className="font-medium text-amber-700 dark:text-amber-400">⚠️ {language === 'en' ? 'Important:' : 'গুরুত্বপূর্ণ:'}</p>
                          <p className="text-muted-foreground">
                            {language === 'en' 
                              ? 'After payment, save the Transaction ID. We will verify and confirm your order.'
                              : 'পেমেন্টের পর ট্রানজেকশন আইডি সংরক্ষণ করুন। আমরা যাচাই করে অর্ডার নিশ্চিত করব।'}
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )}

                {/* Order Notes */}
                <Card>
                  <CardHeader>
                    <CardTitle>{language === 'en' ? 'Order Notes' : 'অর্ডার নোট'}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Textarea
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder={language === 'en' ? 'Any special instructions? (Optional)' : 'কোনো বিশেষ নির্দেশনা? (ঐচ্ছিক)'}
                      rows={3}
                    />
                  </CardContent>
                </Card>

                <div className="flex gap-3">
                  <Button variant="outline" onClick={() => setStep(2)}>
                    {language === 'en' ? 'Back' : 'পেছনে'}
                  </Button>
                  <Button className="flex-1" onClick={handleSubmit} disabled={isSubmitting || paymentProcessing}>
                    {isSubmitting || paymentProcessing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        {paymentProcessing 
                          ? (language === 'en' ? 'Redirecting to Payment...' : 'পেমেন্টে যাচ্ছে...') 
                          : (language === 'en' ? 'Placing Order...' : 'অর্ডার করা হচ্ছে...')}
                      </>
                    ) : (
                      language === 'en' ? 'Place Order' : 'অর্ডার করুন'
                    )}
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>{language === 'en' ? 'Order Summary' : 'অর্ডার সারসংক্ষেপ'}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {items.map((item) => (
                    <div key={`${item.productId}-${item.variantId}`} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {item.product.nameEn} ({item.variant.size}ml) × {item.quantity}
                      </span>
                      <span>{formatCurrency(item.variant.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{language === 'en' ? 'Subtotal' : 'সাবটোটাল'}</span>
                    <span>{formatCurrency(subtotal)}</span>
                  </div>
                  {discountAmount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span>{language === 'en' ? 'Discount' : 'ডিসকাউন্ট'}</span>
                      <span>-{formatCurrency(discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">{language === 'en' ? 'Shipping' : 'শিপিং'}</span>
                    <span>{shippingCost === 0 ? (language === 'en' ? 'Free' : 'ফ্রি') : formatCurrency(shippingCost)}</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="flex justify-between text-lg font-bold">
                  <span>{language === 'en' ? 'Total' : 'মোট'}</span>
                  <span>{formatCurrency(total)}</span>
                </div>

                {appliedDiscount && (
                  <div className="p-3 bg-green-500/10 rounded-lg text-center">
                    <p className="text-sm text-green-600">
                      {language === 'en' ? 'You save' : 'আপনি বাঁচালেন'} {formatCurrency(discountAmount)}
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
