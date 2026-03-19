'use client'

import { useState, useEffect, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Percent,
  BarChart3,
  Menu,
  X,
  LogOut,
  Moon,
  Sun,
  Loader2,
  Settings,
} from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'
import { useLanguageStore, useAuthStore } from '@/store'

const sidebarItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard', labelBn: 'ড্যাশবোর্ড' },
  { href: '/admin/products', icon: Package, label: 'Products', labelBn: 'পণ্য' },
  { href: '/admin/orders', icon: ShoppingCart, label: 'Orders', labelBn: 'অর্ডার' },
  { href: '/admin/customers', icon: Users, label: 'Customers', labelBn: 'গ্রাহক' },
  { href: '/admin/discounts', icon: Percent, label: 'Discounts', labelBn: 'ডিসকাউন্ট' },
  { href: '/admin/analytics', icon: BarChart3, label: 'Analytics', labelBn: 'বিশ্লেষণ' },
  { href: '/admin/settings', icon: Settings, label: 'Settings', labelBn: 'সেটিংস' },
]

// Use useSyncExternalStore for client-only rendering
const emptySubscribe = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isClient = useSyncExternalStore(emptySubscribe, getClientSnapshot, getServerSnapshot)
  const pathname = usePathname()
  const router = useRouter()
  const { theme, setTheme } = useTheme()
  const { language } = useLanguageStore()
  const { user, isAuthenticated, logout } = useAuthStore()

  useEffect(() => {
    // Only redirect after client-side mount and if not authenticated
    if (isClient && !isAuthenticated && pathname !== '/admin/login') {
      // Small delay to allow Zustand to rehydrate from localStorage
      const timer = setTimeout(() => {
        const { isAuthenticated: isAuth } = useAuthStore.getState()
        if (!isAuth && pathname !== '/admin/login') {
          router.push('/admin/login')
        }
      }, 100)
      return () => clearTimeout(timer)
    }
  }, [isClient, isAuthenticated, pathname, router])

  // Show loading during SSR
  if (!isClient) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  // Don't wrap login page with admin layout
  if (pathname === '/admin/login') {
    return <>{children}</>
  }

  // Show loading while checking auth for non-login pages
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto mb-4" />
          <p className="text-muted-foreground">Checking authentication...</p>
        </div>
      </div>
    )
  }

  const isActive = (href: string) => {
    if (href === '/admin') return pathname === '/admin'
    return pathname.startsWith(href)
  }

  const handleLogout = () => {
    logout()
    router.push('/admin/login')
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-background border-b z-50 flex items-center justify-between px-4">
        <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
        <h1 className="font-bold text-lg">UBAQ Admin</h1>
        <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
          {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </Button>
      </header>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setMobileMenuOpen(false)}
          />
          <motion.aside
            initial={{ x: -280 }}
            animate={{ x: 0 }}
            className="lg:hidden fixed left-0 top-0 bottom-0 w-72 bg-background border-r z-50"
          >
            <SidebarContent
              sidebarItems={sidebarItems}
              isActive={isActive}
              language={language}
              user={user}
              logout={handleLogout}
              onItemClick={() => setMobileMenuOpen(false)}
            />
          </motion.aside>
        </>
      )}

      {/* Desktop Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 280 : 80 }}
        className="hidden lg:flex fixed left-0 top-0 bottom-0 bg-background border-r z-30 flex-col"
      >
        <SidebarContent
          sidebarItems={sidebarItems}
          isActive={isActive}
          language={language}
          user={user}
          logout={handleLogout}
          collapsed={!sidebarOpen}
          onToggle={() => setSidebarOpen(!sidebarOpen)}
        />
      </motion.aside>

      {/* Main Content */}
      <main className={`pt-16 lg:pt-0 transition-all duration-300 ${sidebarOpen ? 'lg:ml-[280px]' : 'lg:ml-[80px]'}`}>
        {/* Top Bar */}
        <header className="hidden lg:flex h-16 border-b items-center justify-between px-6 sticky top-0 bg-background/95 backdrop-blur z-20">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="hidden lg:flex"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <h2 className="text-lg font-semibold">
              {sidebarItems.find(item => isActive(item.href))?.label || 'Dashboard'}
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-medium">
                {user?.name?.[0] || 'A'}
              </div>
              <span className="text-sm font-medium">{user?.name || 'Admin'}</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">
          {children}
        </div>
      </main>
    </div>
  )
}

interface SidebarContentProps {
  sidebarItems: Array<{ href: string; icon: React.ElementType; label: string; labelBn: string }>
  isActive: (href: string) => boolean
  language: 'en' | 'bn'
  user: { name?: string; email?: string; role?: string } | null
  logout: () => void
  collapsed?: boolean
  onToggle?: () => void
  onItemClick?: () => void
}

function SidebarContent({
  sidebarItems,
  isActive,
  language,
  user,
  logout,
  collapsed = false,
  onToggle,
  onItemClick,
}: SidebarContentProps) {
  return (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="h-16 flex items-center justify-between px-4 border-b">
        {!collapsed && (
          <Link href="/admin" className="font-bold text-xl">
            UBAQ <span className="text-primary">Admin</span>
          </Link>
        )}
        {collapsed && onToggle && (
          <Button variant="ghost" size="icon" onClick={onToggle} className="mx-auto">
            <Menu className="h-5 w-5" />
          </Button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {sidebarItems.map((item) => {
          const active = isActive(item.href)
          const Icon = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onItemClick}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all ${
                active
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-muted text-muted-foreground hover:text-foreground'
              } ${collapsed ? 'justify-center' : ''}`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {!collapsed && (
                <span className="flex-1">{language === 'en' ? item.label : item.labelBn}</span>
              )}
            </Link>
          )
        })}
      </nav>

      {/* User Section */}
      <div className="border-t p-4">
        {!collapsed ? (
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium">
              {user?.name?.[0] || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{user?.name || 'Admin'}</p>
              <p className="text-xs text-muted-foreground capitalize">{user?.role || 'Administrator'}</p>
            </div>
          </div>
        ) : null}
        <Button
          variant="ghost"
          className={`w-full ${collapsed ? 'justify-center' : 'justify-start'} gap-2 text-muted-foreground hover:text-foreground`}
          onClick={logout}
        >
          <LogOut className="h-4 w-4" />
          {!collapsed && <span>{language === 'en' ? 'Logout' : 'লগআউট'}</span>}
        </Button>
      </div>
    </div>
  )
}
