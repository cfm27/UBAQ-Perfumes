'use client'

import { useLanguageStore } from '@/store'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Sparkles, HelpCircle, Shield, Truck } from 'lucide-react'

export function QuizPromoSection() {
  const { t } = useLanguageStore()

  return (
    <section className="py-16 bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-purple-500/10">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              <span>AI-Powered</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('quiz.title')}
            </h2>
            
            <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Take our personalized fragrance quiz and let our AI algorithm recommend the perfect scents based on your preferences, personality, and lifestyle.
            </p>

            <Button size="lg" className="gap-2" asChild>
              <Link href="/quiz">
                {t('quiz.start')}
                <Sparkles className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export function FeaturesSection() {
  const features = [
    {
      icon: Truck,
      title: 'Free Shipping',
      titleBn: 'ফ্রি শিপিং',
      description: 'On orders over ৳100',
      descriptionBn: '১০০ টাকার উপরে',
    },
    {
      icon: Shield,
      title: '100% Authentic',
      titleBn: '১০০% অরিজিনাল',
      description: 'Guaranteed genuine products',
      descriptionBn: 'অরিজিনাল পণ্য গ্যারান্টি',
    },
    {
      icon: HelpCircle,
      title: '24/7 Support',
      titleBn: '২৪/৭ সাপোর্ট',
      description: 'Always here to help',
      descriptionBn: 'সবসময় সাহায্যে',
    },
    {
      icon: Sparkles,
      title: 'Easy Returns',
      titleBn: 'সহজ রিটার্ন',
      description: '7-day return policy',
      descriptionBn: '৭ দিনের রিটার্ন পলিসি',
    },
  ]

  const { language } = useLanguageStore()

  return (
    <section className="py-12 border-y bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="p-3 rounded-full bg-primary/10 text-primary mb-3">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold">
                  {language === 'en' ? feature.title : feature.titleBn}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {language === 'en' ? feature.description : feature.descriptionBn}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
