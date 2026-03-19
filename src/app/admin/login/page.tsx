'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { Eye, EyeOff, Lock, Mail, AlertCircle, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { useAuthStore, useLanguageStore } from '@/store'

export default function AdminLoginPage() {
  const router = useRouter()
  const { language } = useLanguageStore()
  const { setUser } = useAuthStore()
  
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })

      const data = await response.json()

      if (!response.ok) {
        setError(data.error || 'Login failed')
        setIsLoading(false)
        return
      }

      // Set user in store
      setUser({
        id: data.user.id,
        email: data.user.email,
        name: data.user.name,
        role: data.user.role,
      })

      // Redirect to admin dashboard
      router.push('/admin')
    } catch (err) {
      console.error('Login error:', err)
      setError('An error occurred. Please try again.')
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-rose-50 to-purple-50 dark:from-amber-950/20 dark:via-rose-950/20 dark:to-purple-950/20 p-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <span className="text-3xl font-bold">
              UBAQ <span className="text-primary">Admin</span>
            </span>
            <span className="text-sm text-muted-foreground ml-1">Admin</span>
          </Link>
          <p className="text-muted-foreground mt-2">
            {language === 'en' 
              ? 'Sign in to access admin panel'
              : 'অ্যাডমিন প্যানেলে প্রবেশ করতে সাইন ইন করুন।'}
          </p>
        </div>

        <Card className="border-0 shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl flex items-center justify-center gap-2">
              <Lock className="h-5 w-5" />
              {language === 'en' ? 'Admin Login' : 'অ্যাডমিন লগইন'}
            </CardTitle>
            <CardDescription>
              {language === 'en' 
                ? 'Enter your credentials to access the admin panel'
                : 'অ্যাডমিন প্যানেলে প্রবেশ করতে সাইন ইন করুন।'}
            </CardDescription>
          </CardHeader>
          
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <Alert variant="destructive">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>{error}</AlertDescription>
                </Alert>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">{language === 'en' ? 'Email' : 'ইমেইল'}</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="admin@ubaq.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="pl-10"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">{language === 'en' ? 'Password' : 'পাসওয়ার্ড'}</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-10 pr-10"
                    required
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    {language === 'en' ? 'Signing in...' : 'সাইন ইন হচ্ছে...'}
                  </span>
                ) : (
                  language === 'en' ? 'Sign In' : 'সাইন ইন'
                )}
              </Button>
            </form>
          </CardContent>

          <div className="mt-6 pt-6 border-t text-center text-sm text-muted-foreground">
            <Link href="/" className="hover:text-primary transition-colors">
              ← {language === 'en' ? 'Back to Store' : 'দোকানে ফিরে যান'}
            </Link>
          </div>
        </Card>

        {/* Demo Credentials */}
        <Card className="mt-4 bg-muted/50">
          <CardContent className="p-4">
            <p className="text-sm font-medium mb-2">🔑 Demo Credentials:</p>
            <p className="text-sm text-muted-foreground">
              Email: <code className="bg-background px-1 rounded">admin@ubaq.com</code>
            </p>
            <p className="text-sm text-muted-foreground">
              Password: <code className="bg-background px-1 rounded">admin123</code>
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  )
}
