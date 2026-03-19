'use client'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingSupport from '@/components/layout/FloatingSupport'
import { Card, CardContent } from '@/components/ui/card'
import { Truck, Package, Clock, MapPin, Shield, CreditCard } from 'lucide-react'

export default function ShippingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                <Truck className="h-4 w-4" />
                Shipping Policy
              </div>
              <h1 className="text-4xl font-bold mb-4">
                Shipping Policy
              </h1>
              <h2 className="text-2xl text-muted-foreground">
                শিপিং নীতি
              </h2>
            </div>

            <div className="prose prose-neutral dark:prose-invert max-w-none">
              {/* Delivery Coverage */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <MapPin className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Delivery Coverage / ডেলিভারি এলাকা</h3>
                      <p className="text-muted-foreground mb-4">
                        <strong>English:</strong> We deliver to all 64 districts of Bangladesh. Our delivery network covers both urban and rural areas across the country.
                      </p>
                      <p className="text-muted-foreground">
                        <strong>বাংলা:</strong> আমরা বাংলাদেশের সকল ৬৪টি জেলায় ডেলিভারি দিয়ে থাকি। আমাদের ডেলিভারি নেটওয়ার্ক শহর ও গ্রাম উভয় এলাকা জুড়ে বিস্তৃত।
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Delivery Time */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Clock className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Delivery Time / ডেলিভারি সময়</h3>
                      <div className="space-y-4">
                        <div className="bg-muted/50 p-4 rounded-lg">
                          <h4 className="font-semibold mb-2">Inside Dhaka / ঢাকার ভেতরে</h4>
                          <p className="text-muted-foreground">
                            <strong>English:</strong> 1-2 business days<br/>
                            <strong>বাংলা:</strong> ১-২ কর্মদিবস
                          </p>
                        </div>
                        <div className="bg-muted/50 p-4 rounded-lg">
                          <h4 className="font-semibold mb-2">Outside Dhaka / ঢাকার বাইরে</h4>
                          <p className="text-muted-foreground">
                            <strong>English:</strong> 3-5 business days<br/>
                            <strong>বাংলা:</strong> ৩-৫ কর্মদিবস
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Shipping Charges */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Package className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Shipping Charges / শিপিং চার্জ</h3>
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse">
                          <thead>
                            <tr className="border-b">
                              <th className="text-left py-3 px-4">Location / অবস্থান</th>
                              <th className="text-left py-3 px-4">Charge / চার্জ</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b">
                              <td className="py-3 px-4">Inside Dhaka / ঢাকার ভেতরে</td>
                              <td className="py-3 px-4">৳60</td>
                            </tr>
                            <tr className="border-b">
                              <td className="py-3 px-4">Dhaka Suburbs / ঢাকা শহরতলি</td>
                              <td className="py-3 px-4">৳80</td>
                            </tr>
                            <tr>
                              <td className="py-3 px-4">Outside Dhaka / ঢাকার বাইরে</td>
                              <td className="py-3 px-4">৳120</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                      <div className="mt-4 p-4 bg-green-50 dark:bg-green-950/30 rounded-lg">
                        <p className="text-green-700 dark:text-green-400 font-medium">
                          🎁 FREE SHIPPING on orders above ৳1,000!
                        </p>
                        <p className="text-green-600 dark:text-green-300 text-sm">
                          ৳১,০০০ এর উপরে অর্ডারে ফ্রি শিপিং!
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Order Tracking */}
              <Card className="mb-8">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-primary/10">
                      <Shield className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">Order Tracking / অর্ডার ট্র্যাকিং</h3>
                      <p className="text-muted-foreground mb-4">
                        <strong>English:</strong> Once your order is shipped, you will receive an SMS with your tracking number. You can track your order through our delivery partner's website or contact our customer support.
                      </p>
                      <p className="text-muted-foreground">
                        <strong>বাংলা:</strong> আপনার অর্ডার শিপ হওয়ার পর, আপনি ট্র্যাকিং নম্বর সহ একটি SMS পাবেন। আপনি আমাদের ডেলিভারি পার্টনারের ওয়েবসাইটের মাধ্যমে অর্ডার ট্র্যাক করতে পারবেন বা আমাদের কাস্টমার সাপোর্টে যোগাযোগ করতে পারবেন।
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Important Notes */}
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4">Important Notes / গুরুত্বপূর্ণ তথ্য</h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>
                        <strong>English:</strong> Please ensure someone is available at the delivery address to receive the package.
                        <br/>
                        <strong>বাংলা:</strong> প্যাকেজ গ্রহণের জন্য ডেলিভারি ঠিকানায় কাউকে উপস্থিত থাকতে হবে।
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>
                        <strong>English:</strong> We use trusted courier services for safe and timely delivery.
                        <br/>
                        <strong>বাংলা:</strong> নিরাপদ এবং সময়মতো ডেলিভারির জন্য আমরা বিশ্বস্ত কুরিয়ার সার্ভিস ব্যবহার করি।
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-primary">•</span>
                      <span>
                        <strong>English:</strong> Delivery times may vary during public holidays and adverse weather conditions.
                        <br/>
                        <strong>বাংলা:</strong> সরকারি ছুটি এবং প্রতিকূল আবহাওয়ার সময় ডেলিভারির সময় পরিবর্তিত হতে পারে।
                      </span>
                    </li>
                  </ul>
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
