'use client'

import { useSyncExternalStore } from 'react'
import { motion } from 'framer-motion'
import { CheckCircle, Package, Home } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

// Use useSyncExternalStore for client-only rendering
const emptySubscribe = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get('order')
  const isClient = useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot)

  if (!isClient) return null

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full"
      >
        <Card className="border-green-200 bg-green-50 dark:bg-green-950/20">
          <CardContent className="pt-8 pb-8 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="mx-auto mb-6"
            >
              <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto">
                <CheckCircle className="w-12 h-12 text-green-600 dark:text-green-400" />
              </div>
            </motion.div>

            <h1 className="text-2xl font-bold text-green-800 dark:text-green-200 mb-2">
              অর্ডার সফল হয়েছে!
            </h1>
            <p className="text-green-700 dark:text-green-300 mb-2">
              Order Placed Successfully!
            </p>

            {orderNumber && (
              <div className="bg-white dark:bg-gray-800 rounded-lg p-4 mb-6">
                <p className="text-sm text-muted-foreground">অর্ডার নম্বর / Order Number</p>
                <p className="text-xl font-bold text-primary">{orderNumber}</p>
              </div>
            )}

            <p className="text-sm text-muted-foreground mb-6">
              আপনার অর্ডার সফলভাবে গৃহীত হয়েছে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।
              <br />
              <span className="text-xs">
                Your order has been received. We will contact you shortly.
              </span>
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild variant="outline">
                <Link href="/">
                  <Home className="mr-2 h-4 w-4" />
                  হোম পেজ
                </Link>
              </Button>
              <Button asChild>
                <Link href="/">
                  <Package className="mr-2 h-4 w-4" />
                  শপিং চালিয়ে যান
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
