'use client'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingSupport from '@/components/layout/FloatingSupport'
import { Card, CardContent } from '@/components/ui/card'
import { RotateCcw, AlertCircle, CheckCircle, Clock, Package, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

export default function ReturnsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                <RotateCcw className="h-4 w-4" />
                Return Policy
              </div>
              <h1 className="text-4xl font-bold mb-4">
                Return & Refund Policy
              </h1>
              <h2 className="text-2xl text-muted-foreground">
                রিটার্ন ও রিফান্ড নীতি
              </h2>
            </div>

            <div className="prose prose-neutral dark:prose-invert max-w-none">
              {/* Return Window */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Return Window / রিটার্ন সময়সীমা</h3>
                      <div className="bg-green-50 dark:bg-green-950/30 p-4 rounded-lg mb-4">
                        <p className="text-green-700 dark:text-green-400 font-semibold text-lg">
                          7 Days Return Policy
                        </p>
                        <p className="text-green-600 dark:text-green-300">
                          ৭ দিনের রিটার্ন নীতি
                        </p>
                      </div>
                      <p className="text-muted-foreground">
                        <strong>English:</strong> We accept returns within 7 days of delivery. If you're not satisfied with your purchase, you can initiate a return within this period.
                      </p>
                      <p className="text-muted-foreground mt-2">
                        <strong>বাংলা:</strong> আমরা ডেলিভারির ৭ দিনের মধ্যে রিটার্ন গ্রহণ করি। আপনি আপনার কেনাকাটায় সন্তুষ্ট না হলে, এই সময়ের মধ্যে রিটার্ন শুরু করতে পারেন।
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Eligible for Return */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-green-100 dark:bg-green-950/30">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-4">Eligible for Return / রিটার্নযোগ্য</h3>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                          <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium">Wrong/Different Product Delivered</p>
                            <p className="text-sm text-muted-foreground">ভুল/ভিন্ন পণ্য ডেলিভারি হয়েছে</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                          <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium">Damaged or Leaked Product</p>
                            <p className="text-sm text-muted-foreground">ক্ষতিগ্রস্ত বা লিক হওয়া পণ্য</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                          <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium">Manufacturing Defect</p>
                            <p className="text-sm text-muted-foreground">উৎপাদন ত্রুটি</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                          <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium">Missing Items in Order</p>
                            <p className="text-sm text-muted-foreground">অর্ডারে কিছু পণ্য অনুপস্থিত</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Not Eligible for Return */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-red-100 dark:bg-red-950/30">
                      <AlertCircle className="h-6 w-6 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-4">Not Eligible for Return / রিটার্নযোগ্য নয়</h3>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                          <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium">Used or Opened Products</p>
                            <p className="text-sm text-muted-foreground">ব্যবহৃত বা খোলা পণ্য</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                          <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium">Products without Original Packaging</p>
                            <p className="text-sm text-muted-foreground">মূল প্যাকেজিং ছাড়া পণ্য</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                          <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium">Return Request After 7 Days</p>
                            <p className="text-sm text-muted-foreground">৭ দিন পরে রিটার্ন অনুরোধ</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-muted/50 rounded-lg">
                          <AlertCircle className="h-5 w-5 text-red-500 shrink-0 mt-0.5" />
                          <div>
                            <p className="font-medium">Scent/Preference Change of Mind</p>
                            <p className="text-sm text-muted-foreground">গন্ধ/পছন্দ পরিবর্তন</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* How to Return */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Package className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-4">How to Return / কিভাবে রিটার্ন করবেন</h3>
                      <div className="space-y-4">
                        <div className="flex items-start gap-4">
                          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold shrink-0">1</div>
                          <div>
                            <p className="font-medium">Contact Support</p>
                            <p className="text-sm text-muted-foreground">Contact us via WhatsApp at 01533-870999 within 7 days of delivery</p>
                            <p className="text-sm text-muted-foreground">ডেলিভারির ৭ দিনের মধ্যে 01533-870999 নম্বরে WhatsApp এ যোগাযোগ করুন</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-4">
                          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold shrink-0">2</div>
                          <div>
                            <p className="font-medium">Provide Details</p>
                            <p className="text-sm text-muted-foreground">Share your order ID and photos of the issue</p>
                            <p className="text-sm text-muted-foreground">আপনার অর্ডার ID এবং সমস্যার ছবি শেয়ার করুন</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-4">
                          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold shrink-0">3</div>
                          <div>
                            <p className="font-medium">Approval & Pickup</p>
                            <p className="text-sm text-muted-foreground">Once approved, we will arrange pickup from your location</p>
                            <p className="text-sm text-muted-foreground">অনুমোদিত হলে, আমরা আপনার লোকেশন থেকে পিকআপের ব্যবস্থা করব</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-4">
                          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold shrink-0">4</div>
                          <div>
                            <p className="font-medium">Refund/Replacement</p>
                            <p className="text-sm text-muted-foreground">After inspection, refund or replacement will be processed within 3-5 business days</p>
                            <p className="text-sm text-muted-foreground">পরিদর্শনের পর, ৩-৫ কর্মদিবসের মধ্যে রিফান্ড বা প্রতিস্থাপন প্রক্রিয়া করা হবে</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Refund Process */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Refund Process / রিফান্ড প্রক্রিয়া</h3>
                  <div className="space-y-3 text-muted-foreground">
                    <p>
                      <strong>English:</strong> Refunds are processed through the original payment method. For Cash on Delivery orders, refunds will be sent via mobile banking (bKash/Nagad) or bank transfer.
                    </p>
                    <p>
                      <strong>বাংলা:</strong> রিফান্ড মূল পেমেন্ট পদ্ধতির মাধ্যমে প্রক্রিয়া করা হয়। ক্যাশ অন ডেলিভারি অর্ডারের জন্য, মোবাইল ব্যাংকিং (বিকাশ/নগদ) বা ব্যাংক ট্রান্সফারের মাধ্যমে রিফান্ড পাঠানো হবে।
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Contact CTA */}
              <Card className="bg-gradient-to-r from-amber-50 to-rose-50 dark:from-amber-950/30 dark:to-rose-950/30 border-0">
                <CardContent className="p-8 text-center">
                  <h3 className="text-xl font-semibold mb-2">Need Help with Returns?</h3>
                  <p className="text-muted-foreground mb-4">রিটার্নে সাহায্য দরকার?</p>
                  <p className="text-sm text-muted-foreground mb-4">
                    Contact our support team via WhatsApp at 01533-870999
                  </p>
                  <Button asChild className="gap-2">
                    <Link href="https://wa.me/8801533870999" target="_blank">
                      Contact Support
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingSupport />
    </div>
  )
}
