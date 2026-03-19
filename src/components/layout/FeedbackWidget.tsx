'use client'

import { useState } from 'react'
import { ThumbsUp, HelpCircle, ThumbsDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguageStore } from '@/store'
import { motion, AnimatePresence } from 'framer-motion'

export default function FeedbackWidget() {
  const { t } = useLanguageStore()
  const [submitted, setSubmitted] = useState(false)
  const [feedback, setFeedback] = useState<'happy' | 'confused' | 'bad' | null>(null)

  const handleFeedback = async (type: 'happy' | 'confused' | 'bad') => {
    // TODO: Implement feedback API
    setFeedback(type)
    setTimeout(() => setSubmitted(true), 500)
  }

  const feedbackOptions = [
    { type: 'happy' as const, icon: ThumbsUp, label: t('feedback.happy'), color: 'text-green-500' },
    { type: 'confused' as const, icon: HelpCircle, label: t('feedback.confused'), color: 'text-yellow-500' },
    { type: 'bad' as const, icon: ThumbsDown, label: t('feedback.bad'), color: 'text-red-500' },
  ]

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed bottom-6 left-6 z-50 bg-card rounded-lg shadow-lg border p-4"
      >
        <p className="text-sm text-muted-foreground">Thank you for your feedback!</p>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed bottom-6 left-6 z-50 bg-card rounded-lg shadow-lg border p-4"
    >
      <p className="text-sm font-medium mb-3">{t('feedback.title')}</p>
      <div className="flex gap-2">
        {feedbackOptions.map((option) => (
          <Button
            key={option.type}
            variant={feedback === option.type ? 'default' : 'outline'}
            size="sm"
            className="flex flex-col gap-1 h-auto py-2"
            onClick={() => handleFeedback(option.type)}
          >
            <option.icon className={`h-4 w-4 ${feedback === option.type ? '' : option.color}`} />
            <span className="text-xs">{option.label}</span>
          </Button>
        ))}
      </div>
    </motion.div>
  )
}
