'use client'

import { useLanguageStore } from '@/store'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Flower, TreeDeciduous, Citrus, Snowflake, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

const categories = [
  {
    name: 'Floral',
    nameBn: 'ফ্লোরাল',
    description: 'Romantic and feminine scents',
    icon: Flower,
    color: 'bg-pink-500',
    href: '/shop?type=floral',
  },
  {
    name: 'Woody',
    nameBn: 'উডি',
    description: 'Warm and earthy aromas',
    icon: TreeDeciduous,
    color: 'bg-amber-700',
    href: '/shop?type=woody',
  },
  {
    name: 'Citrus',
    nameBn: 'সিট্রাস',
    description: 'Fresh and energizing notes',
    icon: Citrus,
    color: 'bg-orange-500',
    href: '/shop?type=citrus',
  },
  {
    name: 'Cool',
    nameBn: 'কুল',
    description: 'Fresh and aquatic vibes',
    icon: Snowflake,
    color: 'bg-cyan-500',
    href: '/shop?type=cool',
  },
]

export default function CategorySection() {
  const { language } = useLanguageStore()

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">
              {language === 'en' ? 'Shop by Fragrance Type' : 'ফ্র্যাগ্রেন্স টাইপ অনুযায়ী কিনুন'}
            </h2>
            <p className="text-muted-foreground mt-2">
              {language === 'en'
                ? 'Find your perfect scent by category'
                : 'ক্যাটাগরি অনুযায়ী আপনার সঠিক সুগন্ধি খুঁজুন'}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category, index) => {
            const Icon = category.icon
            return (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link href={category.href}>
                  <Card className="group cursor-pointer hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <CardContent className="p-6 text-center">
                      <div className={`inline-flex p-4 rounded-full ${category.color} text-white mb-4 group-hover:scale-110 transition-transform`}>
                        <Icon className="h-8 w-8" />
                      </div>
                      <h3 className="font-semibold text-lg">
                        {language === 'en' ? category.name : category.nameBn}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1 hidden sm:block">
                        {category.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
