'use client'

import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FloatingSupport from '@/components/layout/FloatingSupport'
import FeedbackWidget from '@/components/layout/FeedbackWidget'
import HeroSection from '@/components/home/HeroSection'
import CategorySection from '@/components/home/CategorySection'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import { QuizPromoSection, FeaturesSection } from '@/components/home/QuizPromoSection'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <CategorySection />
        <FeaturedProducts
          title="Featured Products"
          titleBn="বিশেষ পণ্য"
        />
        <QuizPromoSection />
        <FeaturedProducts
          title="UBAQ Originals"
          titleBn="ইউবিএকিউ অরিজিনালস"
          viewAllHref="/shop?originals=true"
          filter={{ isOriginal: true }}
        />
        <FeaturesSection />
      </main>
      <Footer />
      <FloatingSupport />
      <FeedbackWidget />
    </div>
  )
}
