'use client'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingSupport from '@/components/layout/FloatingSupport'
import { Card, CardContent } from '@/components/ui/card'
import { CreditCard, Shield, Clock, CheckCircle, AlertCircle, Wallet, Building, Smartphone } from 'lucide-react'

export default function PaymentPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                <CreditCard className="h-4 w-4" />
                Payment Policy
              </div>
              <h1 className="text-4xl font-bold mb-4">
                Payment Methods & Policy
              </h1>
              <h2 className="text-2xl text-muted-foreground">
                পেমেন্ট পদ্ধতি ও নীতি
              </h2>
            </div>

            <div className="prose prose-neutral dark:prose-invert max-w-none">
              {/* Accepted Payment Methods */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <CreditCard className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold mb-4">Accepted Payment Methods / গ্রহণযোগ্য পেমেন্ট পদ্ধতি</h3>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Cash on Delivery */}
                        <div className="p-4 bg-muted/50 rounded-lg">
                          <div className="flex items-center gap-3 mb-2">
                            <Wallet className="h-6 w-6 text-green-600" />
                            <h4 className="font-semibold">Cash on Delivery (COD)</h4>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            <strong>English:</strong> Pay in cash when you receive your order. This is our most popular payment method.
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            <strong>বাংলা:</strong> অর্ডার পাওয়ার সময় নগদ পেমেন্ট করুন। এটি আমাদের সবচেয়ে জনপ্রিয় পেমেন্ট পদ্ধতি।
                          </p>
                        </div>

                        {/* Mobile Banking */}
                        <div className="p-4 bg-muted/50 rounded-lg">
                          <div className="flex items-center gap-3 mb-2">
                            <Smartphone className="h-6 w-6 text-pink-600" />
                            <h4 className="font-semibold">Mobile Banking</h4>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            <strong>English:</strong> We accept payments via:
                          </p>
                          <ul className="text-sm text-muted-foreground space-y-1">
                            <li>• bKash (বিকাশ)</li>
                            <li>• Nagad (নগদ)</li>
                            <li>• Rocket (রকেট)</li>
                          </ul>
                        </div>

                        {/* Bank Transfer */}
                        <div className="p-4 bg-muted/50 rounded-lg">
                          <div className="flex items-center gap-3 mb-2">
                            <Building className="h-6 w-6 text-blue-600" />
                            <h4 className="font-semibold">Bank Transfer</h4>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            <strong>English:</strong> Direct bank transfer to our account. Account details will be provided during checkout.
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            <strong>বাংলা:</strong> আমাদের অ্যাকাউন্টে সরাসরি ব্যাংক ট্রান্সফার। চেকআউটের সময় অ্যাকাউন্টের বিবরণ দেওয়া হবে।
                          </p>
                        </div>

                        {/* Card Payment */}
                        <div className="p-4 bg-muted/50 rounded-lg">
                          <div className="flex items-center gap-3 mb-2">
                            <CreditCard className="h-6 w-6 text-purple-600" />
                            <h4 className="font-semibold">Card Payment</h4>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            <strong>English:</strong> Visa, MasterCard, and local debit/credit cards accepted via secure payment gateway.
                          </p>
                          <p className="text-sm text-muted-foreground mt-1">
                            <strong>বাংলা:</strong> ভিসা, মাস্টারকার্ড এবং স্থানীয় ডেবিট/ক্রেডিট কার্ড গ্রহণযোগ্য।
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Security */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-green-100 dark:bg-green-950/30">
                      <Shield className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Payment Security / পেমেন্ট নিরাপত্তা</h3>
                      <div className="space-y-3 text-muted-foreground">
                        <div className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span>
                            <strong>English:</strong> All online payments are processed through secure, encrypted payment gateways.
                            <br/>
                            <strong>বাংলা:</strong> সমস্ত অনলাইন পেমেন্ট নিরাপদ, এনক্রিপ্টেড পেমেন্ট গেটওয়ের মাধ্যমে প্রক্রিয়া করা হয়।
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span>
                            <strong>English:</strong> We never store your complete card details on our servers.
                            <br/>
                            <strong>বাংলা:</strong> আমরা আপনার সম্পূর্ণ কার্ডের বিবরণ আমাদের সার্ভারে কখনো সংরক্ষণ করি না।
                          </span>
                        </div>
                        <div className="flex items-start gap-2">
                          <CheckCircle className="h-5 w-5 text-green-500 shrink-0 mt-0.5" />
                          <span>
                            <strong>English:</strong> Your payment information is protected with SSL encryption.
                            <br/>
                            <strong>বাংলা:</strong> আপনার পেমেন্ট তথ্য SSL এনক্রিপশন দ্বারা সুরক্ষিত।
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Pricing Policy */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Pricing Policy / মূল্য নীতি</h3>
                  <div className="space-y-4 text-muted-foreground">
                    <p>
                      <strong>English:</strong> All prices displayed on our website are in Bangladeshi Taka (BDT) and include VAT. Prices may be subject to change without prior notice.
                    </p>
                    <p>
                      <strong>বাংলা:</strong> আমাদের ওয়েবসাইটে প্রদর্শিত সমস্ত মূল্য বাংলাদেশী টাকায় (BDT) এবং ভ্যাট অন্তর্ভুক্ত। পূর্ব নোটিশ ছাড়াই মূল্য পরিবর্তিত হতে পারে।
                    </p>
                    
                    <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                      <h4 className="font-semibold text-blue-700 dark:text-blue-400 mb-2">Dynamic Pricing / ডায়নামিক প্রাইসিং</h4>
                      <p className="text-sm text-blue-600 dark:text-blue-300">
                        <strong>English:</strong> Prices vary based on bottle size (30ml, 50ml, 100ml). Larger bottles offer better value per ml.
                      </p>
                      <p className="text-sm text-blue-600 dark:text-blue-300 mt-1">
                        <strong>বাংলা:</strong> বোতলের আকার (৩০মিলি, ৫০মিলি, ১০০মিলি) অনুযায়ী মূল্য পরিবর্তিত হয়। বড় বোতলে প্রতি মিলিতে ভালো মূল্য পাবেন।
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Important Notes */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Important Notes / গুরুত্বপূর্ণ তথ্য</h3>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-950/30 rounded-lg">
                      <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-amber-700 dark:text-amber-400">COD Orders</p>
                        <p className="text-sm text-muted-foreground">
                          For COD orders, please keep exact change ready as delivery agents may not carry change.
                        </p>
                        <p className="text-sm text-muted-foreground">
                          COD অর্ডারের জন্য, ডেলিভারি এজেন্টদের কাছে খুচরা নাও থাকতে পারে, তাই সঠিক পরিমাণ টাকা প্রস্তুত রাখুন।
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-amber-50 dark:bg-amber-950/30 rounded-lg">
                      <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-amber-700 dark:text-amber-400">Advance Payment</p>
                        <p className="text-sm text-muted-foreground">
                          For orders above ৳5,000, we may require advance payment or verification.
                        </p>
                        <p className="text-sm text-muted-foreground">
                          ৳৫,০০০ এর উপরে অর্ডারের জন্য, আমাদের অগ্রিম পেমেন্ট বা ভেরিফিকেশন প্রয়োজন হতে পারে।
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 p-3 bg-green-50 dark:bg-green-950/30 rounded-lg">
                      <CheckCircle className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="font-medium text-green-700 dark:text-green-400">Order Confirmation</p>
                        <p className="text-sm text-muted-foreground">
                          You will receive an SMS/Email confirmation after successful payment.
                        </p>
                        <p className="text-sm text-muted-foreground">
                          সফল পেমেন্টের পর আপনি SMS/ইমেইল কনফার্মেশন পাবেন।
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Transaction Time */}
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Transaction Processing Time / লেনদেন প্রক্রিয়াকরণের সময়</h3>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-3 px-4">Payment Method / পেমেন্ট পদ্ধতি</th>
                              <th className="text-left py-3 px-4">Processing Time / প্রক্রিয়াকরণের সময়</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b">
                              <td className="py-3 px-4">Mobile Banking (bKash/Nagad)</td>
                              <td className="py-3 px-4">Instant / তাৎক্ষণিক</td>
                            </tr>
                            <tr className="border-b">
                              <td className="py-3 px-4">Card Payment</td>
                              <td className="py-3 px-4">Instant / তাৎক্ষণিক</td>
                            </tr>
                            <tr className="border-b">
                              <td className="py-3 px-4">Bank Transfer</td>
                              <td className="py-3 px-4">1-2 business days / ১-২ কর্মদিবস</td>
                            </tr>
                            <tr>
                              <td className="py-3 px-4">Cash on Delivery</td>
                              <td className="py-3 px-4">On delivery / ডেলিভারির সময়</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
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
