'use client'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingSupport from '@/components/layout/FloatingSupport'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { 
  Sparkles, 
  Target, 
  Heart, 
  Award,
  Users,
  Clock,
  Shield,
  Truck,
  MapPin,
  Phone,
  Mail
} from 'lucide-react'
import Link from 'next/link'

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 dark:from-amber-950/20 dark:via-rose-950/20 dark:to-purple-950/20 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
                  <Sparkles className="h-4 w-4" />
                  Our Story
                </div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  About UBAQ Perfumes
                </h1>
                <h2 className="text-2xl text-muted-foreground mb-6">
                  ইউবিএকিউ পারফিউমস সম্পর্কে
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  Discover the essence of luxury with UBAQ Perfumes. We bring you a curated collection 
                  of premium fragrances that capture moments, emotions, and memories.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <Card className="border-0 shadow-lg">
                <CardContent className="p-8 md:p-12">
                  <div className="prose prose-neutral dark:prose-invert max-w-none">
                    <h3 className="text-2xl font-bold mb-4">Our Journey / আমাদের যাত্রা</h3>
                    <p className="text-muted-foreground mb-4">
                      <strong>English:</strong> UBAQ Perfumes was born from a passion for exquisite fragrances and a 
                      commitment to making luxury scents accessible to everyone in Bangladesh. Based in Bogura, 
                      we have grown from a small boutique to a trusted destination for perfume enthusiasts.
                    </p>
                    <p className="text-muted-foreground mb-4">
                      <strong>বাংলা:</strong> ইউবিএকিউ পারফিউমস সুন্দর সুগন্ধির প্রতি ভালোবাসা এবং বাংলাদেশে 
                      সবার জন্য বিলাসবহুল সুগন্ধ সহজলভ্য করার প্রতিশ্রুতি থেকে জন্ম নিয়েছে। বগুড়ায় অবস্থিত, 
                      আমরা একটি ছোট বুটিক থেকে পারফিউম প্রেমীদের জন্য একটি বিশ্বস্ত গন্তব্যে পরিণত হয়েছি।
                    </p>
                    <p className="text-muted-foreground">
                      <strong>English:</strong> We specialize in offering a diverse range of fragrances - from 
                      international designer perfumes to our exclusive UBAQ Originals collection. Each product 
                      is carefully selected to ensure authenticity, quality, and lasting impression.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 bg-muted/30">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-2">Our Values / আমাদের মূল্যবোধ</h2>
              <p className="text-muted-foreground">What drives us forward</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              <Card className="text-center p-6">
                <CardContent className="pt-6">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Shield className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">100% Authentic</h3>
                  <p className="text-sm text-muted-foreground">
                    We guarantee every product is genuine and sourced from authorized channels.
                    <br/>
                    <span className="text-xs">প্রতিটি পণ্য ১০০% অরিজিনাল</span>
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-6">
                <CardContent className="pt-6">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Heart className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Customer First</h3>
                  <p className="text-sm text-muted-foreground">
                    Your satisfaction is our priority. We go the extra mile for every customer.
                    <br/>
                    <span className="text-xs">গ্রাহক সন্তুষ্টি আমাদের অগ্রাধিকার</span>
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-6">
                <CardContent className="pt-6">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Award className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Quality Assured</h3>
                  <p className="text-sm text-muted-foreground">
                    Every product undergoes strict quality checks before reaching you.
                    <br/>
                    <span className="text-xs">কঠোর মান নিয়ন্ত্রণ</span>
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-6">
                <CardContent className="pt-6">
                  <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                    <Truck className="h-7 w-7 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Pan Bangladesh Delivery</h3>
                  <p className="text-sm text-muted-foreground">
                    We deliver to all 64 districts with safe packaging and tracking.
                    <br/>
                    <span className="text-xs">৬৪ জেলায় ডেলিভারি</span>
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">500+</div>
                  <p className="text-muted-foreground">
                    Products / পণ্য
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">10K+</div>
                  <p className="text-muted-foreground">
                    Happy Customers / সন্তুষ্ট গ্রাহক
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">64</div>
                  <p className="text-muted-foreground">
                    Districts Covered / জেলা
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">4.8★</div>
                  <p className="text-muted-foreground">
                    Average Rating / গড় রেটিং
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 bg-gradient-to-r from-amber-500 to-rose-500">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center text-white">
              <h2 className="text-3xl font-bold mb-4">Ready to Find Your Signature Scent?</h2>
              <p className="text-white/90 mb-8">আপনার সিগনেচার সুগন্ধ খুঁজে পেতে প্রস্তুত?</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" asChild>
                  <Link href="/shop">Browse Collection</Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" asChild>
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <FloatingSupport />
    </div>
  )
}

import { motion } from 'framer-motion'
