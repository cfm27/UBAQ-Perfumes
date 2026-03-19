import { create } from 'zustand'
import { persist } from 'zustand/middleware'

// Types
export interface Product {
  id: string
  name: string
  nameEn: string
  nameBn?: string
  slug: string
  description?: string
  descriptionEn?: string
  descriptionBn?: string
  categoryId?: string
  brand?: string
  fragranceType: string
  gender: string
  season?: string
  topNotes?: string
  middleNotes?: string
  baseNotes?: string
  longevity?: string
  sillage?: string
  images: string
  mainImage?: string
  isOriginal: boolean
  isLuxuryBottle: boolean
  tier: string
  inStock: boolean
  stockQuantity: number
  rating: number
  reviewCount: number
  variants: ProductVariant[]
  category?: Category
}

export interface ProductVariant {
  id: string
  productId: string
  size: number
  price: number
  mrp: number
  sku: string
  stock: number
}

export interface Category {
  id: string
  name: string
  nameEn: string
  nameBn?: string
  slug: string
  image?: string
}

export interface CartItem {
  productId: string
  variantId: string
  product: Product
  variant: ProductVariant
  quantity: number
}

export interface ComparisonItem {
  productId: string
  product: Product
}

// Discount types
export interface Discount {
  id: string
  name: string
  nameEn: string
  nameBn?: string
  type: 'percentage' | 'fixed' | 'bogo'
  value: number
  code?: string
  minPurchase?: number
  maxDiscount?: number
  startDate: string
  endDate: string
  isActive: boolean
  productIds?: string[]
}

export interface AppliedDiscount {
  code: string
  discount: Discount
  discountAmount: number
}

// Language Store
interface LanguageState {
  language: 'en' | 'bn'
  setLanguage: (lang: 'en' | 'bn') => void
  t: (key: string) => string
}

const translations: Record<string, Record<'en' | 'bn', string>> = {
  // Navigation
  'nav.home': { en: 'Home', bn: 'হোম' },
  'nav.shop': { en: 'Shop', bn: 'দোকান' },
  'nav.collections': { en: 'Collections', bn: 'কালেকশন' },
  'nav.quiz': { en: 'Fragrance Quiz', bn: 'ফ্র্যাগ্রেন্স কুইজ' },
  'nav.about': { en: 'About', bn: 'আমাদের সম্পর্কে' },
  'nav.contact': { en: 'Contact', bn: 'যোগাযোগ' },
  
  // Auth
  'auth.login': { en: 'Login', bn: 'লগইন' },
  'auth.signup': { en: 'Sign Up', bn: 'সাইন আপ' },
  'auth.logout': { en: 'Logout', bn: 'লগআউট' },
  'auth.email': { en: 'Email', bn: 'ইমেইল' },
  'auth.phone': { en: 'Phone', bn: 'ফোন' },
  'auth.password': { en: 'Password', bn: 'পাসওয়ার্ড' },
  'auth.name': { en: 'Full Name', bn: 'পুরো নাম' },
  
  // Product
  'product.addToCart': { en: 'Add to Cart', bn: 'কার্টে যোগ করুন' },
  'product.buyNow': { en: 'Buy Now', bn: 'এখনই কিনুন' },
  'product.outOfStock': { en: 'Out of Stock', bn: 'স্টক শেষ' },
  'product.reviews': { en: 'Reviews', bn: 'রিভিউ' },
  'product.description': { en: 'Description', bn: 'বিবরণ' },
  'product.specifications': { en: 'Specifications', bn: 'স্পেসিফিকেশন' },
  'product.topNotes': { en: 'Top Notes', bn: 'টপ নোটস' },
  'product.middleNotes': { en: 'Middle Notes', bn: 'মিডল নোটস' },
  'product.baseNotes': { en: 'Base Notes', bn: 'বেস নোটস' },
  'product.longevity': { en: 'Longevity', bn: 'স্থায়িত্ব' },
  'product.size': { en: 'Size', bn: 'সাইজ' },
  'product.price': { en: 'Price', bn: 'মূল্য' },
  
  // Filters
  'filter.filterBy': { en: 'Filter By', bn: 'ফিল্টার করুন' },
  'filter.fragranceType': { en: 'Fragrance Type', bn: 'ফ্র্যাগ্রেন্স টাইপ' },
  'filter.floral': { en: 'Floral', bn: 'ফ্লোরাল' },
  'filter.woody': { en: 'Woody', bn: 'উডি' },
  'filter.citrus': { en: 'Citrus', bn: 'সিট্রাস' },
  'filter.cool': { en: 'Cool', bn: 'কুল' },
  'filter.gender': { en: 'Gender', bn: 'লিঙ্গ' },
  'filter.men': { en: 'Men', bn: 'পুরুষ' },
  'filter.women': { en: 'Women', bn: 'মহিলা' },
  'filter.unisex': { en: 'Unisex', bn: 'ইউনিসেক্স' },
  'filter.season': { en: 'Season', bn: 'ঋতু' },
  'filter.summer': { en: 'Summer', bn: 'গ্রীষ্ম' },
  'filter.winter': { en: 'Winter', bn: 'শীত' },
  'filter.all': { en: 'All Seasons', bn: 'সব ঋতু' },
  'filter.priceRange': { en: 'Price Range', bn: 'মূল্য পরিসীমা' },
  'filter.clearAll': { en: 'Clear All', bn: 'সব মুছুন' },
  
  // Cart
  'cart.title': { en: 'Shopping Cart', bn: 'শপিং কার্ট' },
  'cart.empty': { en: 'Your cart is empty', bn: 'আপনার কার্ট খালি' },
  'cart.subtotal': { en: 'Subtotal', bn: 'সাবটোটাল' },
  'cart.shipping': { en: 'Shipping', bn: 'শিপিং' },
  'cart.total': { en: 'Total', bn: 'মোট' },
  'cart.checkout': { en: 'Checkout', bn: 'চেকআউট' },
  'cart.continueShopping': { en: 'Continue Shopping', bn: 'কেনাকাটা চালিয়ে যান' },
  
  // Wishlist
  'wishlist.title': { en: 'Wishlist', bn: 'উইশলিস্ট' },
  'wishlist.empty': { en: 'Your wishlist is empty', bn: 'আপনার উইশলিস্ট খালি' },
  'wishlist.addToWishlist': { en: 'Add to Wishlist', bn: 'উইশলিস্টে যোগ করুন' },
  'wishlist.removeFromWishlist': { en: 'Remove from Wishlist', bn: 'উইশলিস্ট থেকে সরান' },
  
  // Comparison
  'comparison.title': { en: 'Compare Products', bn: 'পণ্য তুলনা' },
  'comparison.add': { en: 'Add to Compare', bn: 'তুলনায় যোগ করুন' },
  'comparison.remove': { en: 'Remove', bn: 'সরান' },
  'comparison.maxReached': { en: 'Maximum 3 products can be compared', bn: 'সর্বোচ্চ ৩টি পণ্য তুলনা করা যাবে' },
  
  // Quiz
  'quiz.title': { en: 'Find Your Perfect Fragrance', bn: 'আপনার সঠিক ফ্র্যাগ্রেন্স খুঁজুন' },
  'quiz.start': { en: 'Start Quiz', bn: 'কুইজ শুরু করুন' },
  'quiz.next': { en: 'Next', bn: 'পরবর্তী' },
  'quiz.back': { en: 'Back', bn: 'পেছনে' },
  'quiz.seeResults': { en: 'See Results', bn: 'ফলাফল দেখুন' },
  'quiz.retake': { en: 'Retake Quiz', bn: 'কুইজ পুনরায় নিন' },
  
  // Footer
  'footer.about': { en: 'About Us', bn: 'আমাদের সম্পর্কে' },
  'footer.contact': { en: 'Contact Us', bn: 'যোগাযোগ' },
  'footer.shipping': { en: 'Shipping Policy', bn: 'শিপিং পলিসি' },
  'footer.returns': { en: 'Return Policy', bn: 'রিটার্ন পলিসি' },
  'footer.payment': { en: 'Payment Methods', bn: 'পেমেন্ট পদ্ধতি' },
  'footer.privacy': { en: 'Privacy Policy', bn: 'গোপনীয়তা নীতি' },
  'footer.terms': { en: 'Terms of Service', bn: 'সেবার শর্তাবলী' },
  'footer.newsletter': { en: 'Subscribe to Newsletter', bn: 'নিউজলেটার সাবস্ক্রাইব করুন' },
  'footer.newsletterPlaceholder': { en: 'Enter your email', bn: 'আপনার ইমেইল লিখুন' },
  'footer.subscribe': { en: 'Subscribe', bn: 'সাবস্ক্রাইব' },
  'footer.allRightsReserved': { en: 'All Rights Reserved', bn: 'সর্বস্বত্ব সংরক্ষিত' },
  
  // Support
  'support.title': { en: 'Need Help?', bn: 'সাহায্য দরকার?' },
  'support.whatsapp': { en: 'WhatsApp', bn: 'হোয়াটসঅ্যাপ' },
  'support.facebook': { en: 'Facebook', bn: 'ফেসবুক' },
  
  // Feedback
  'feedback.title': { en: 'How was your experience?', bn: 'আপনার অভিজ্ঞতা কেমন ছিল?' },
  'feedback.happy': { en: 'Happy', bn: 'খুশি' },
  'feedback.confused': { en: 'Confused', bn: 'বিভ্রান্ত' },
  'feedback.bad': { en: 'Not Good', bn: 'ভালো না' },
  
  // Hero
  'hero.title': { en: 'Discover Your Signature Scent', bn: 'আপনার সিগনেচার সুগন্ধি আবিষ্কার করুন' },
  'hero.subtitle': { en: 'Premium fragrances curated for every occasion and personality', bn: 'প্রতিটি অনুষ্ঠান এবং ব্যক্তিত্বের জন্য বাছাইকৃত প্রিমিয়াম সুগন্ধি' },
  'hero.shopNow': { en: 'Shop Now', bn: 'এখনই কিনুন' },
  'hero.takeQuiz': { en: 'Take the Quiz', bn: 'কুইজ নিন' },
  
  // Sections
  'section.featured': { en: 'Featured Products', bn: 'বিশেষ পণ্য' },
  'section.newArrivals': { en: 'New Arrivals', bn: 'নতুন আগমন' },
  'section.bestsellers': { en: 'Bestsellers', bn: 'বেস্টসেলার' },
  'section.ubaqOriginals': { en: 'UBAQ Originals', bn: 'ইউবিএকিউ অরিজিনালস' },
  'section.luxuryBottles': { en: 'Luxury Bottles', bn: 'লাক্সারি বোতল' },
  'section.viewAll': { en: 'View All', bn: 'সব দেখুন' },
  
  // Admin
  'admin.dashboard': { en: 'Dashboard', bn: 'ড্যাশবোর্ড' },
  'admin.products': { en: 'Products', bn: 'পণ্য' },
  'admin.orders': { en: 'Orders', bn: 'অর্ডার' },
  'admin.customers': { en: 'Customers', bn: 'গ্রাহক' },
  'admin.discounts': { en: 'Discounts', bn: 'ডিসকাউন্ট' },
  'admin.analytics': { en: 'Analytics', bn: 'বিশ্লেষণ' },
  'admin.settings': { en: 'Settings', bn: 'সেটিংস' },
  
  // Discount
  'discount.code': { en: 'Discount Code', bn: 'ডিসকাউন্ট কোড' },
  'discount.apply': { en: 'Apply', bn: 'প্রয়োগ করুন' },
  'discount.applied': { en: 'Discount Applied!', bn: 'ডিসকাউন্ট প্রয়োগ হয়েছে!' },
  'discount.invalid': { en: 'Invalid discount code', bn: 'অবৈধ ডিসকাউন্ট কোড' },
  'discount.expired': { en: 'This code has expired', bn: 'এই কোডটির মেয়াদ শেষ' },
  'discount.minPurchase': { en: 'Minimum purchase requirement not met', bn: 'ন্যূনতম কেনাকাটার প্রয়োজনীয়তা পূরণ হয়নি' },
  'discount.remove': { en: 'Remove', bn: 'সরান' },
  'discount.saved': { en: 'You saved', bn: 'আপনি বাঁচিয়েছেন' },
  'discount.percentage': { en: 'Percentage Off', bn: 'শতাংশ ছাড়' },
  'discount.fixed': { en: 'Fixed Amount Off', bn: 'নির্দিষ্ট পরিমাণ ছাড়' },
  'discount.bogo': { en: 'Buy One Get One', bn: 'একটি কিনুন একটি পান' },
  'discount.create': { en: 'Create Discount', bn: 'ডিসকাউন্ট তৈরি করুন' },
  'discount.edit': { en: 'Edit Discount', bn: 'ডিসকাউন্ট সম্পাদনা' },
  'discount.delete': { en: 'Delete Discount', bn: 'ডিসকাউন্ট মুছুন' },
  'discount.active': { en: 'Active', bn: 'সক্রিয়' },
  'discount.inactive': { en: 'Inactive', bn: 'নিষ্ক্রিয়' },
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      language: 'en',
      setLanguage: (lang) => set({ language: lang }),
      t: (key) => {
        const { language } = get()
        return translations[key]?.[language] || key
      },
    }),
    {
      name: 'language-storage',
    }
  )
)

// Cart Store
interface CartState {
  items: CartItem[]
  isOpen: boolean
  addItem: (product: Product, variant: ProductVariant, quantity?: number) => void
  removeItem: (productId: string, variantId: string) => void
  updateQuantity: (productId: string, variantId: string, quantity: number) => void
  clearCart: () => void
  toggleCart: () => void
  setCartOpen: (open: boolean) => void
  getTotal: () => number
  getItemCount: () => number
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (product, variant, quantity = 1) => {
        const items = get().items
        const existingIndex = items.findIndex(
          (item) => item.productId === product.id && item.variantId === variant.id
        )
        if (existingIndex >= 0) {
          const newItems = [...items]
          newItems[existingIndex].quantity += quantity
          set({ items: newItems })
        } else {
          set({
            items: [...items, { productId: product.id, variantId: variant.id, product, variant, quantity }],
          })
        }
      },
      removeItem: (productId, variantId) => {
        set({
          items: get().items.filter(
            (item) => !(item.productId === productId && item.variantId === variantId)
          ),
        })
      },
      updateQuantity: (productId, variantId, quantity) => {
        const items = get().items
        const index = items.findIndex(
          (item) => item.productId === productId && item.variantId === variantId
        )
        if (index >= 0) {
          const newItems = [...items]
          if (quantity <= 0) {
            newItems.splice(index, 1)
          } else {
            newItems[index].quantity = quantity
          }
          set({ items: newItems })
        }
      },
      clearCart: () => set({ items: [] }),
      toggleCart: () => set({ isOpen: !get().isOpen }),
      setCartOpen: (open) => set({ isOpen: open }),
      getTotal: () => get().items.reduce((total, item) => total + item.variant.price * item.quantity, 0),
      getItemCount: () => get().items.reduce((count, item) => count + item.quantity, 0),
    }),
    {
      name: 'cart-storage',
    }
  )
)

// Wishlist Store
interface WishlistState {
  items: string[]
  isOpen: boolean
  addItem: (productId: string) => void
  removeItem: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  toggleWishlist: () => void
  setWishlistOpen: (open: boolean) => void
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      addItem: (productId) => {
        if (!get().items.includes(productId)) {
          set({ items: [...get().items, productId] })
        }
      },
      removeItem: (productId) => {
        set({ items: get().items.filter((id) => id !== productId) })
      },
      isInWishlist: (productId) => get().items.includes(productId),
      toggleWishlist: () => set({ isOpen: !get().isOpen }),
      setWishlistOpen: (open) => set({ isOpen: open }),
    }),
    {
      name: 'wishlist-storage',
    }
  )
)

// Comparison Store
interface ComparisonState {
  items: ComparisonItem[]
  addToComparison: (product: Product) => void
  removeFromComparison: (productId: string) => void
  isInComparison: (productId: string) => boolean
  clearComparison: () => void
}

export const useComparisonStore = create<ComparisonState>()(
  persist(
    (set, get) => ({
      items: [],
      addToComparison: (product) => {
        if (get().items.length < 3 && !get().isInComparison(product.id)) {
          set({ items: [...get().items, { productId: product.id, product }] })
        }
      },
      removeFromComparison: (productId) => {
        set({ items: get().items.filter((item) => item.productId !== productId) })
      },
      isInComparison: (productId) => get().items.some((item) => item.productId === productId),
      clearComparison: () => set({ items: [] }),
    }),
    {
      name: 'comparison-storage',
    }
  )
)

// Auth Store
interface AuthState {
  user: {
    id: string
    email: string
    name?: string
    role: string
  } | null
  isAuthenticated: boolean
  setUser: (user: AuthState['user']) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'auth-storage',
    }
  )
)

// UI Store
interface UIState {
  isSearchOpen: boolean
  isMobileMenuOpen: boolean
  isComparisonOpen: boolean
  setSearchOpen: (open: boolean) => void
  setMobileMenuOpen: (open: boolean) => void
  setComparisonOpen: (open: boolean) => void
}

export const useUIStore = create<UIState>((set) => ({
  isSearchOpen: false,
  isMobileMenuOpen: false,
  isComparisonOpen: false,
  setSearchOpen: (open) => set({ isSearchOpen: open }),
  setMobileMenuOpen: (open) => set({ isMobileMenuOpen: open }),
  setComparisonOpen: (open) => set({ isComparisonOpen: open }),
}))

// Discount Store
interface DiscountState {
  appliedDiscount: AppliedDiscount | null
  isLoading: boolean
  error: string | null
  applyDiscount: (code: string, subtotal: number) => Promise<boolean>
  removeDiscount: () => void
  getDiscountAmount: (subtotal: number) => number
  getFinalTotal: (subtotal: number, shipping: number) => number
}

export const useDiscountStore = create<DiscountState>()(
  persist(
    (set, get) => ({
      appliedDiscount: null,
      isLoading: false,
      error: null,
      
      applyDiscount: async (code: string, subtotal: number) => {
        set({ isLoading: true, error: null })
        
        try {
          const response = await fetch('/api/discounts/validate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ code, subtotal }),
          })
          
          const data = await response.json()
          
          if (!response.ok) {
            set({ error: data.error || 'Invalid discount code', isLoading: false })
            return false
          }
          
          const discount = data.discount as Discount
          
          // Calculate discount amount
          let discountAmount = 0
          
          if (discount.type === 'percentage') {
            discountAmount = (subtotal * discount.value) / 100
            if (discount.maxDiscount) {
              discountAmount = Math.min(discountAmount, discount.maxDiscount)
            }
          } else if (discount.type === 'fixed') {
            discountAmount = Math.min(discount.value, subtotal)
          }
          
          set({
            appliedDiscount: {
              code: code.toUpperCase(),
              discount,
              discountAmount,
            },
            isLoading: false,
            error: null,
          })
          
          return true
        } catch (error) {
          set({ error: 'Failed to apply discount', isLoading: false })
          return false
        }
      },
      
      removeDiscount: () => {
        set({ appliedDiscount: null, error: null })
      },
      
      getDiscountAmount: (subtotal: number) => {
        const { appliedDiscount } = get()
        if (!appliedDiscount) return 0
        
        const discount = appliedDiscount.discount
        let amount = 0
        
        if (discount.type === 'percentage') {
          amount = (subtotal * discount.value) / 100
          if (discount.maxDiscount) {
            amount = Math.min(amount, discount.maxDiscount)
          }
        } else if (discount.type === 'fixed') {
          amount = Math.min(discount.value, subtotal)
        }
        
        return amount
      },
      
      getFinalTotal: (subtotal: number, shipping: number) => {
        const discountAmount = get().getDiscountAmount(subtotal)
        return subtotal - discountAmount + shipping
      },
    }),
    {
      name: 'discount-storage',
    }
  )
)
