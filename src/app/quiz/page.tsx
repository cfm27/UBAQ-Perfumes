'use client'

import { useState } from 'react'
import { useLanguageStore, Product } from '@/store'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { Card, CardContent } from '@/components/ui/card'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ArrowRight, RotateCcw, Sparkles, Check } from 'lucide-react'
import ProductCard from '@/components/product/ProductCard'

interface QuizQuestion {
  id: string
  question: string
  questionBn: string
  options: {
    id: string
    label: string
    labelBn: string
    icon?: string
    value: {
      fragranceType?: string[]
      gender?: string[]
      season?: string[]
      tier?: string[]
    }
  }[]
}

const quizQuestions: QuizQuestion[] = [
  {
    id: 'occasion',
    question: 'What occasion are you shopping for?',
    questionBn: 'আপনি কোন অনুষ্ঠানের জন্য কিনছেন?',
    options: [
      {
        id: 'daily',
        label: 'Daily Wear',
        labelBn: 'দৈনন্দিন ব্যবহার',
        value: { tier: ['low', 'middle'] }
      },
      {
        id: 'work',
        label: 'Work/Office',
        labelBn: 'অফিস/কাজ',
        value: { fragranceType: ['Cool', 'Citrus'], tier: ['middle'] }
      },
      {
        id: 'special',
        label: 'Special Events',
        labelBn: 'বিশেষ অনুষ্ঠান',
        value: { tier: ['top'] }
      },
      {
        id: 'romantic',
        label: 'Date Night',
        labelBn: 'ডেট নাইট',
        value: { fragranceType: ['Floral', 'Woody'], tier: ['top', 'middle'] }
      }
    ]
  },
  {
    id: 'preference',
    question: 'What type of scents do you prefer?',
    questionBn: 'আপনি কোন ধরনের সুগন্ধ পছন্দ করেন?',
    options: [
      {
        id: 'floral',
        label: 'Floral & Romantic',
        labelBn: 'ফ্লোরাল ও রোমান্টিক',
        value: { fragranceType: ['Floral'] }
      },
      {
        id: 'woody',
        label: 'Woody & Earthy',
        labelBn: 'উডি ও আর্থি',
        value: { fragranceType: ['Woody'] }
      },
      {
        id: 'citrus',
        label: 'Fresh & Citrusy',
        labelBn: 'ফ্রেশ ও সিট্রাস',
        value: { fragranceType: ['Citrus'] }
      },
      {
        id: 'cool',
        label: 'Cool & Aquatic',
        labelBn: 'কুল ও অ্যাকোয়াটিক',
        value: { fragranceType: ['Cool'] }
      }
    ]
  },
  {
    id: 'gender',
    question: 'Who is this fragrance for?',
    questionBn: 'এই সুগন্ধি কার জন্য?',
    options: [
      {
        id: 'men',
        label: 'Men',
        labelBn: 'পুরুষ',
        value: { gender: ['Men'] }
      },
      {
        id: 'women',
        label: 'Women',
        labelBn: 'মহিলা',
        value: { gender: ['Women'] }
      },
      {
        id: 'unisex',
        label: 'Unisex',
        labelBn: 'ইউনিসেক্স',
        value: { gender: ['Unisex', 'Men', 'Women'] }
      }
    ]
  },
  {
    id: 'season',
    question: 'Which season will you wear this most?',
    questionBn: 'আপনি এটি কোন ঋতুতে সবচেয়ে বেশি পরবেন?',
    options: [
      {
        id: 'summer',
        label: 'Summer',
        labelBn: 'গ্রীষ্ম',
        value: { season: ['Summer'], fragranceType: ['Citrus', 'Cool'] }
      },
      {
        id: 'winter',
        label: 'Winter',
        labelBn: 'শীত',
        value: { season: ['Winter'], fragranceType: ['Woody', 'Floral'] }
      },
      {
        id: 'all',
        label: 'Year-round',
        labelBn: 'সারা বছর',
        value: { season: ['Summer', 'Winter', 'All'] }
      }
    ]
  },
  {
    id: 'budget',
    question: 'What\'s your budget range?',
    questionBn: 'আপনার বাজেট কত?',
    options: [
      {
        id: 'budget',
        label: 'Budget-friendly (Under ৳2000)',
        labelBn: 'বাজেট-ফ্রেন্ডলি (৳২০০০ এর নিচে)',
        value: { tier: ['low'] }
      },
      {
        id: 'mid',
        label: 'Mid-range (৳2000-5000)',
        labelBn: 'মিড-রেঞ্জ (৳২০০০-৫০০০)',
        value: { tier: ['middle'] }
      },
      {
        id: 'premium',
        label: 'Premium (Above ৳5000)',
        labelBn: 'প্রিমিয়াম (৳৫০০০ এর উপরে)',
        value: { tier: ['top'] }
      }
    ]
  }
]

// Sample products for recommendations
const sampleProducts: Product[] = [
  {
    id: '1',
    name: 'Midnight Rose',
    nameEn: 'Midnight Rose',
    nameBn: 'মিডনাইট রোজ',
    slug: 'midnight-rose',
    fragranceType: 'Floral',
    gender: 'Women',
    season: 'Winter',
    images: '[]',
    isOriginal: false,
    isLuxuryBottle: false,
    tier: 'top',
    inStock: true,
    stockQuantity: 50,
    rating: 4.8,
    reviewCount: 124,
    variants: [
      { id: '1-30', productId: '1', size: 30, price: 2500, mrp: 3000, sku: 'MR-30', stock: 20 },
      { id: '1-50', productId: '1', size: 50, price: 3500, mrp: 4500, sku: 'MR-50', stock: 15 },
      { id: '1-100', productId: '1', size: 100, price: 5500, mrp: 7000, sku: 'MR-100', stock: 15 },
    ],
    brand: 'UBAQ',
  },
  {
    id: '2',
    name: 'Ocean Breeze',
    nameEn: 'Ocean Breeze',
    nameBn: 'ওশান ব্রিজ',
    slug: 'ocean-breeze',
    fragranceType: 'Cool',
    gender: 'Men',
    season: 'Summer',
    images: '[]',
    isOriginal: true,
    isLuxuryBottle: false,
    tier: 'middle',
    inStock: true,
    stockQuantity: 30,
    rating: 4.5,
    reviewCount: 89,
    variants: [
      { id: '2-30', productId: '2', size: 30, price: 1800, mrp: 2000, sku: 'OB-30', stock: 10 },
      { id: '2-50', productId: '2', size: 50, price: 2800, mrp: 3200, sku: 'OB-50', stock: 10 },
      { id: '2-100', productId: '2', size: 100, price: 4500, mrp: 5500, sku: 'OB-100', stock: 10 },
    ],
    brand: 'UBAQ Original',
  },
  {
    id: '3',
    name: 'Golden Sandalwood',
    nameEn: 'Golden Sandalwood',
    nameBn: 'গোল্ডেন চন্দন',
    slug: 'golden-sandalwood',
    fragranceType: 'Woody',
    gender: 'Unisex',
    season: 'Winter',
    images: '[]',
    isOriginal: false,
    isLuxuryBottle: false,
    tier: 'top',
    inStock: true,
    stockQuantity: 25,
    rating: 4.9,
    reviewCount: 156,
    variants: [
      { id: '3-30', productId: '3', size: 30, price: 3200, mrp: 3500, sku: 'GS-30', stock: 8 },
      { id: '3-50', productId: '3', size: 50, price: 4800, mrp: 5500, sku: 'GS-50', stock: 9 },
      { id: '3-100', productId: '3', size: 100, price: 7500, mrp: 8500, sku: 'GS-100', stock: 8 },
    ],
    brand: 'Luxe Collection',
  },
  {
    id: '4',
    name: 'Citrus Burst',
    nameEn: 'Citrus Burst',
    nameBn: 'সিট্রাস বার্স্ট',
    slug: 'citrus-burst',
    fragranceType: 'Citrus',
    gender: 'Unisex',
    season: 'Summer',
    images: '[]',
    isOriginal: false,
    isLuxuryBottle: false,
    tier: 'middle',
    inStock: true,
    stockQuantity: 40,
    rating: 4.3,
    reviewCount: 67,
    variants: [
      { id: '4-30', productId: '4', size: 30, price: 1500, mrp: 1800, sku: 'CB-30', stock: 15 },
      { id: '4-50', productId: '4', size: 50, price: 2200, mrp: 2800, sku: 'CB-50', stock: 15 },
      { id: '4-100', productId: '4', size: 100, price: 3800, mrp: 4500, sku: 'CB-100', stock: 10 },
    ],
    brand: 'Fresh Collection',
  },
  {
    id: '5',
    name: 'Velvet Night',
    nameEn: 'Velvet Night',
    nameBn: 'ভেলভেট নাইট',
    slug: 'velvet-night',
    fragranceType: 'Woody',
    gender: 'Men',
    season: 'Winter',
    images: '[]',
    isOriginal: true,
    isLuxuryBottle: false,
    tier: 'top',
    inStock: true,
    stockQuantity: 20,
    rating: 4.7,
    reviewCount: 98,
    variants: [
      { id: '5-30', productId: '5', size: 30, price: 2800, mrp: 3200, sku: 'VN-30', stock: 7 },
      { id: '5-50', productId: '5', size: 50, price: 4200, mrp: 5000, sku: 'VN-50', stock: 7 },
      { id: '5-100', productId: '5', size: 100, price: 6800, mrp: 8000, sku: 'VN-100', stock: 6 },
    ],
    brand: 'UBAQ Original',
  },
  {
    id: '6',
    name: 'Spring Garden',
    nameEn: 'Spring Garden',
    nameBn: 'স্প্রিং গার্ডেন',
    slug: 'spring-garden',
    fragranceType: 'Floral',
    gender: 'Women',
    season: 'Summer',
    images: '[]',
    isOriginal: false,
    isLuxuryBottle: false,
    tier: 'low',
    inStock: true,
    stockQuantity: 60,
    rating: 4.4,
    reviewCount: 112,
    variants: [
      { id: '6-30', productId: '6', size: 30, price: 1200, mrp: 1500, sku: 'SG-30', stock: 25 },
      { id: '6-50', productId: '6', size: 50, price: 1800, mrp: 2200, sku: 'SG-50', stock: 20 },
      { id: '6-100', productId: '6', size: 100, price: 3000, mrp: 3800, sku: 'SG-100', stock: 15 },
    ],
    brand: 'Nature Collection',
  },
  {
    id: '7',
    name: 'Royal Oud',
    nameEn: 'Royal Oud',
    nameBn: 'রয়্যাল ওউদ',
    slug: 'royal-oud',
    fragranceType: 'Woody',
    gender: 'Men',
    season: 'Winter',
    images: '[]',
    isOriginal: true,
    isLuxuryBottle: true,
    tier: 'top',
    inStock: true,
    stockQuantity: 15,
    rating: 4.9,
    reviewCount: 203,
    variants: [
      { id: '7-30', productId: '7', size: 30, price: 4500, mrp: 5000, sku: 'RO-30', stock: 5 },
      { id: '7-50', productId: '7', size: 50, price: 6800, mrp: 7500, sku: 'RO-50', stock: 5 },
      { id: '7-100', productId: '7', size: 100, price: 10500, mrp: 12000, sku: 'RO-100', stock: 5 },
    ],
    brand: 'UBAQ Premium',
  },
  {
    id: '8',
    name: 'Fresh Dew',
    nameEn: 'Fresh Dew',
    nameBn: 'ফ্রেশ ডিউ',
    slug: 'fresh-dew',
    fragranceType: 'Cool',
    gender: 'Women',
    season: 'Summer',
    images: '[]',
    isOriginal: false,
    isLuxuryBottle: false,
    tier: 'middle',
    inStock: true,
    stockQuantity: 35,
    rating: 4.2,
    reviewCount: 54,
    variants: [
      { id: '8-30', productId: '8', size: 30, price: 1600, mrp: 2000, sku: 'FD-30', stock: 12 },
      { id: '8-50', productId: '8', size: 50, price: 2400, mrp: 3000, sku: 'FD-50', stock: 12 },
      { id: '8-100', productId: '8', size: 100, price: 4000, mrp: 5000, sku: 'FD-100', stock: 11 },
    ],
    brand: 'Aqua Collection',
  }
]

interface QuizAnswers {
  [questionId: string]: string
}

export default function FragranceQuiz() {
  const { t, language } = useLanguageStore()
  const [currentStep, setCurrentStep] = useState(0)
  const [answers, setAnswers] = useState<QuizAnswers>({})
  const [showResults, setShowResults] = useState(false)
  const [recommendations, setRecommendations] = useState<Product[]>([])

  const progress = ((currentStep + 1) / quizQuestions.length) * 100
  const currentQuestion = quizQuestions[currentStep]

  const handleAnswer = (optionId: string) => {
    setAnswers({ ...answers, [currentQuestion.id]: optionId })
    
    if (currentStep < quizQuestions.length - 1) {
      setCurrentStep(currentStep + 1)
    } else {
      calculateRecommendations({ ...answers, [currentQuestion.id]: optionId })
    }
  }

  const calculateRecommendations = (allAnswers: QuizAnswers) => {
    // Collect all preferences from answers
    const preferences = {
      fragranceType: [] as string[],
      gender: [] as string[],
      season: [] as string[],
      tier: [] as string[],
    }

    Object.entries(allAnswers).forEach(([questionId, optionId]) => {
      const question = quizQuestions.find(q => q.id === questionId)
      const option = question?.options.find(o => o.id === optionId)
      
      if (option?.value) {
        if (option.value.fragranceType) {
          preferences.fragranceType.push(...option.value.fragranceType)
        }
        if (option.value.gender) {
          preferences.gender.push(...option.value.gender)
        }
        if (option.value.season) {
          preferences.season.push(...option.value.season)
        }
        if (option.value.tier) {
          preferences.tier.push(...option.value.tier)
        }
      }
    })

    // Score each product based on preferences
    const scoredProducts = sampleProducts.map(product => {
      let score = 0
      
      // Fragrance type match
      if (preferences.fragranceType.length > 0 && preferences.fragranceType.includes(product.fragranceType)) {
        score += 3
      }
      
      // Gender match
      if (preferences.gender.length > 0 && preferences.gender.includes(product.gender)) {
        score += 2
      }
      
      // Season match
      if (preferences.season.length > 0 && product.season && preferences.season.includes(product.season)) {
        score += 2
      }
      
      // Tier match
      if (preferences.tier.length > 0 && preferences.tier.includes(product.tier)) {
        score += 1
      }
      
      // Boost by rating
      score += product.rating / 10
      
      return { product, score }
    })

    // Sort by score and take top 4
    const topProducts = scoredProducts
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map(sp => sp.product)

    setRecommendations(topProducts)
    setShowResults(true)
  }

  const goBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const restartQuiz = () => {
    setCurrentStep(0)
    setAnswers({})
    setShowResults(false)
    setRecommendations([])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 dark:from-amber-950/20 dark:via-rose-950/20 dark:to-purple-950/20">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-2xl mx-auto">
          {!showResults ? (
            <>
              {/* Progress */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-muted-foreground">
                    {language === 'en' ? 'Question' : 'প্রশ্ন'} {currentStep + 1} {language === 'en' ? 'of' : '/'} {quizQuestions.length}
                  </span>
                  <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>

              {/* Question */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQuestion.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card className="border-0 shadow-lg">
                    <CardContent className="p-8">
                      <h2 className="text-2xl font-bold mb-8 text-center">
                        {language === 'en' ? currentQuestion.question : currentQuestion.questionBn}
                      </h2>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {currentQuestion.options.map((option) => (
                          <Button
                            key={option.id}
                            variant={answers[currentQuestion.id] === option.id ? 'default' : 'outline'}
                            className="h-auto py-6 px-6 justify-start text-left"
                            onClick={() => handleAnswer(option.id)}
                          >
                            <div className="flex items-center gap-3">
                              {answers[currentQuestion.id] === option.id && (
                                <Check className="h-5 w-5 shrink-0" />
                              )}
                              <span className="font-medium">
                                {language === 'en' ? option.label : option.labelBn}
                              </span>
                            </div>
                          </Button>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex justify-between mt-6">
                <Button
                  variant="ghost"
                  onClick={goBack}
                  disabled={currentStep === 0}
                  className="gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  {language === 'en' ? 'Back' : t('quiz.back')}
                </Button>
                
                {answers[currentQuestion.id] && currentStep < quizQuestions.length - 1 && (
                  <Button
                    onClick={() => setCurrentStep(currentStep + 1)}
                    className="gap-2"
                  >
                    {language === 'en' ? 'Next' : t('quiz.next')}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                )}
                
                {answers[currentQuestion.id] && currentStep === quizQuestions.length - 1 && (
                  <Button
                    onClick={() => calculateRecommendations(answers)}
                    className="gap-2"
                  >
                    <Sparkles className="h-4 w-4" />
                    {language === 'en' ? 'See Results' : t('quiz.seeResults')}
                  </Button>
                )}
              </div>
            </>
          ) : (
            /* Results */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                  <Sparkles className="h-4 w-4" />
                  <span>AI-Powered Recommendations</span>
                </div>
                <h2 className="text-3xl font-bold mb-2">
                  {language === 'en' ? 'Your Perfect Matches' : 'আপনার পারফেক্ট ম্যাচ'}
                </h2>
                <p className="text-muted-foreground">
                  {language === 'en' 
                    ? 'Based on your preferences, we recommend these fragrances:'
                    : 'আপনার পছন্দ অনুযায়ী, আমরা এই সুগন্ধিগুলি সুপারিশ করি:'}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {recommendations.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>

              <div className="text-center">
                <Button variant="outline" onClick={restartQuiz} className="gap-2">
                  <RotateCcw className="h-4 w-4" />
                  {language === 'en' ? 'Retake Quiz' : t('quiz.retake')}
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
