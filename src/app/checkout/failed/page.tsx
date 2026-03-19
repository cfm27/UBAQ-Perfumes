'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { XCircle, RefreshCw, Home, Phone } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useLanguageStore } from '@/store'

export default function CheckoutFailedPage() {
  const { language } = useLanguageStore()
  const searchParams = useSearchParams()
  const [orderId, setOrderId] = useState<string | null>(null)
  const [reason, setReason] = useState<string | null>(null)
  
  useEffect(() => {
    setOrderId(searchParams.get('orderId'))
    setReason(searchParams.get('reason'))
  }, [searchParams])
  
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <Card className="text-center p-8">
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-red-500/10 flex items-center justify-center">
            <XCircle className="w-10 h-10 text-red-600" />
          </div>
          
          <h1 className="text-2xl font-bold mb-2">
            {language === 'en' ? 'Payment Failed' : 'পেমেন্ট ব্যর্থ'}
          </h1>
          
          <p className="text-muted-foreground mb-4">
            {language === 'en' 
              ? 'Unfortunately, your payment could not be processed.'
              : 'দুর্ভাগ্যবশত, আপনার পেমেন্ট সম্পন্ন করা যায়নি।'}
          </p>
          
          {reason && (
            <div className="bg-red-500/10 rounded-lg p-4 mb-4">
              <p className="text-sm text-red-600">
                {language === 'en' ? 'Reason' : 'কারণ'}: {reason}
              </p>
            </div>
          )}
          
          {orderId && (
            <div className="bg-muted rounded-lg p-4 mb-4">
              <p className="text-sm text-muted-foreground mb-1">
                {language === 'en' ? 'Order ID' : 'অর্ডার আইডি'}
              </p>
              <p className="font-mono font-medium">{orderId}</p>
            </div>
          )}
          
          <p className="text-sm text-muted-foreground mb-6">
            {language === 'en' 
              ? 'Your cart items are still saved. You can try again or choose a different payment method.'
              : 'আপনার কার্ট আইটেমগুলো এখনও সংরক্ষিত আছে। আপনি আবার চেষ্টা করতে পারেন বা অন্য পেমেন্ট পদ্ধতি বেছে নিতে পারেন।'}
          </p>
          
          <div className="flex flex-col gap-3">
            <Button asChild className="w-full">
              <Link href="/checkout">
                <RefreshCw className="mr-2 h-4 w-4" />
                {language === 'en' ? 'Try Again' : 'আবার চেষ্টা করুন'}
              </Link>
            </Button>
            <Button asChild variant="outline" className="w-full">
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                {language === 'en' ? 'Go to Home' : 'হোমে যান'}
              </Link>
            </Button>
          </div>
        </Card>
        
        <div className="mt-6 text-center">
          <p className="text-sm text-muted-foreground mb-2">
            {language === 'en' 
              ? 'Having trouble? Contact our support team:'
              : 'সমস্যা হচ্ছে? আমাদের সাপোর্ট টিমের সাথে যোগাযোগ করুন:'}
          </p>
          <p className="font-medium flex items-center justify-center gap-2">
            <Phone className="h-4 w-4" />
            +880 1XXX-XXXXXX
          </p>
        </div>
      </motion.div>
    </div>
  )
}
