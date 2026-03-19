'use client'

import { useState } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingSupport from '@/components/layout/FloatingSupport'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { 
  MapPin, 
  Phone, 
  Mail,
  Clock,
  Facebook,
  MessageCircle,
  Send
} from 'lucide-react'
import { motion } from 'framer-motion'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement contact form API
    setSubmitted(true)
  }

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
                <h1 className="text-4xl md:text-5xl font-bold mb-4">
                  Contact Us
                </h1>
                <h2 className="text-2xl text-muted-foreground">
                  যোগাযোগ করুন
                </h2>
              </motion.div>
            </div>
          </div>
        </section>

        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Contact Information */}
                <div className="space-y-8">
                  <div>
                    <h2 className="text-2xl font-bold mb-6">Get in Touch / যোগাযোগ করুন</h2>
                    <p className="text-muted-foreground mb-8">
                      Have questions about our perfumes or need help with your order? 
                      We're here to assist you. Reach out to us through any of the channels below.
                    </p>
                    <p className="text-muted-foreground">
                      আমাদের পারফিউম সম্পর্কে প্রশ্ন আছে বা আপনার অর্ডারে সাহায্য দরকার? 
                      আমরা আপনাকে সাহায্য করতে এখানে আছি। নিচের যেকোনো মাধ্যমে আমাদের সাথে যোগাযোগ করুন।
                    </p>
                  </div>

                  {/* Contact Cards */}
                  <div className="space-y-4">
                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-full bg-green-100 dark:bg-green-950/30">
                            <MessageCircle className="h-6 w-6 text-green-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">WhatsApp</h3>
                            <p className="text-muted-foreground text-sm mb-2">Fastest way to reach us</p>
                            <a 
                              href="https://wa.me/8801533870999" 
                              target="_blank"
                              className="text-lg font-medium text-primary hover:underline"
                            >
                              01533-870999
                            </a>
                            <p className="text-sm text-muted-foreground mt-1">
                              সবচেয়ে দ্রুত যোগাযোগের উপায়
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-950/30">
                            <Phone className="h-6 w-6 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">Phone</h3>
                            <p className="text-muted-foreground text-sm mb-2">Call us directly</p>
                            <a 
                              href="tel:+8801533870999" 
                              className="text-lg font-medium text-primary hover:underline"
                            >
                              01533-870999
                            </a>
                            <p className="text-sm text-muted-foreground mt-1">
                              সরাসরি কল করুন
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-full bg-red-100 dark:bg-red-950/30">
                            <Mail className="h-6 w-6 text-red-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">Email</h3>
                            <p className="text-muted-foreground text-sm mb-2">Send us an email</p>
                            <a 
                              href="mailto:ubaqbd01@gmail.com" 
                              className="text-lg font-medium text-primary hover:underline"
                            >
                              ubaqbd01@gmail.com
                            </a>
                            <p className="text-sm text-muted-foreground mt-1">
                              ইমেইল পাঠান
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-full bg-blue-100 dark:bg-blue-950/30">
                            <Facebook className="h-6 w-6 text-blue-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">Facebook</h3>
                            <p className="text-muted-foreground text-sm mb-2">Follow us on Facebook</p>
                            <a 
                              href="https://www.facebook.com/share/181HZz2HRG/" 
                              target="_blank"
                              className="text-lg font-medium text-primary hover:underline"
                            >
                              UBAQ Perfumes
                            </a>
                            <p className="text-sm text-muted-foreground mt-1">
                              ফেসবুকে ফলো করুন
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-full bg-amber-100 dark:bg-amber-950/30">
                            <MapPin className="h-6 w-6 text-amber-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">Location</h3>
                            <p className="text-muted-foreground text-sm mb-2">Our store location</p>
                            <p className="text-lg font-medium">
                              MALOTINAGOR, BOGURA
                            </p>
                            <p className="text-muted-foreground">
                              BANGLADESH
                            </p>
                            <p className="text-sm text-muted-foreground mt-1">
                              মালতিনগর, বগুড়া, বাংলাদেশ
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="p-3 rounded-full bg-purple-100 dark:bg-purple-950/30">
                            <Clock className="h-6 w-6 text-purple-600" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-semibold mb-1">Business Hours</h3>
                            <p className="text-muted-foreground text-sm mb-2">When we're available</p>
                            <div className="space-y-1">
                              <p className="font-medium">Saturday - Thursday</p>
                              <p className="text-muted-foreground">10:00 AM - 9:00 PM</p>
                              <p className="font-medium mt-2">Friday</p>
                              <p className="text-muted-foreground">3:00 PM - 9:00 PM</p>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">
                              শনিবার - বৃহস্পতিবার: সকাল ১০টা - রাত ৯টা
                              <br/>
                              শুক্রবার: বিকাল ৩টা - রাত ৯টা
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>

                {/* Contact Form */}
                <div>
                  <Card className="border-0 shadow-lg">
                    <CardContent className="p-8">
                      <h2 className="text-2xl font-bold mb-2">Send a Message</h2>
                      <h3 className="text-lg text-muted-foreground mb-6">মেসেজ পাঠান</h3>
                      
                      {submitted ? (
                        <div className="text-center py-8">
                          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-green-100 dark:bg-green-950/30 flex items-center justify-center">
                            <Send className="h-8 w-8 text-green-600" />
                          </div>
                          <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
                          <p className="text-muted-foreground mb-4">
                            Your message has been sent. We'll get back to you soon.
                          </p>
                          <p className="text-sm text-muted-foreground">
                            আপনার মেসেজ পাঠানো হয়েছে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।
                          </p>
                          <Button 
                            className="mt-6" 
                            onClick={() => setSubmitted(false)}
                          >
                            Send Another Message
                          </Button>
                        </div>
                      ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                          <div className="space-y-2">
                            <Label htmlFor="name">Your Name / আপনার নাম</Label>
                            <Input
                              id="name"
                              placeholder="Enter your name"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              required
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="email">Email / ইমেইল</Label>
                            <Input
                              id="email"
                              type="email"
                              placeholder="your@email.com"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              required
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone / ফোন</Label>
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="01XXXXXXXXX"
                              value={formData.phone}
                              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                              required
                            />
                          </div>
                          
                          <div className="space-y-2">
                            <Label htmlFor="message">Message / মেসেজ</Label>
                            <Textarea
                              id="message"
                              placeholder="How can we help you?"
                              value={formData.message}
                              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                              rows={5}
                              required
                            />
                          </div>
                          
                          <Button type="submit" className="w-full" size="lg">
                            <Send className="h-4 w-4 mr-2" />
                            Send Message
                          </Button>
                        </form>
                      )}
                    </CardContent>
                  </Card>
                </div>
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
