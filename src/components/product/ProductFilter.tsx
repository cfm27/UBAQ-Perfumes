'use client'

import { useLanguageStore } from '@/store'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Slider } from '@/components/ui/slider'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { X } from 'lucide-react'

interface FilterState {
  fragranceType: string[]
  gender: string[]
  season: string[]
  priceRange: [number, number]
  isOriginal: boolean | null
  tier: string[]
}

interface ProductFilterProps {
  filters: FilterState
  onFilterChange: (filters: FilterState) => void
  maxPrice: number
}

export default function ProductFilter({ filters, onFilterChange, maxPrice = 15000 }: ProductFilterProps) {
  const { t, language } = useLanguageStore()

  const fragranceTypes = [
    { id: 'Floral', label: t('filter.floral'), labelBn: 'ফ্লোরাল' },
    { id: 'Woody', label: t('filter.woody'), labelBn: 'উডি' },
    { id: 'Citrus', label: t('filter.citrus'), labelBn: 'সিট্রাস' },
    { id: 'Cool', label: t('filter.cool'), labelBn: 'কুল' },
  ]

  const genders = [
    { id: 'Men', label: t('filter.men'), labelBn: 'পুরুষ' },
    { id: 'Women', label: t('filter.women'), labelBn: 'মহিলা' },
    { id: 'Unisex', label: t('filter.unisex'), labelBn: 'ইউনিসেক্স' },
  ]

  const seasons = [
    { id: 'Summer', label: t('filter.summer'), labelBn: 'গ্রীষ্ম' },
    { id: 'Winter', label: t('filter.winter'), labelBn: 'শীত' },
    { id: 'All', label: t('filter.all'), labelBn: 'সব ঋতু' },
  ]

  const tiers = [
    { id: 'top', label: 'Premium', labelBn: 'প্রিমিয়াম' },
    { id: 'middle', label: 'Standard', labelBn: 'স্ট্যান্ডার্ড' },
    { id: 'low', label: 'Budget', labelBn: 'বাজেট' },
  ]

  const handleCheckboxChange = (category: keyof Pick<FilterState, 'fragranceType' | 'gender' | 'season' | 'tier'>, value: string) => {
    const current = filters[category] as string[]
    const updated = current.includes(value)
      ? current.filter((v) => v !== value)
      : [...current, value]
    onFilterChange({ ...filters, [category]: updated })
  }

  const clearAllFilters = () => {
    onFilterChange({
      fragranceType: [],
      gender: [],
      season: [],
      priceRange: [0, maxPrice],
      isOriginal: null,
      tier: [],
    })
  }

  const hasActiveFilters = 
    filters.fragranceType.length > 0 ||
    filters.gender.length > 0 ||
    filters.season.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < maxPrice ||
    filters.isOriginal !== null ||
    filters.tier.length > 0

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-lg">{t('filter.filterBy')}</h3>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearAllFilters}>
            <X className="h-4 w-4 mr-1" />
            {t('filter.clearAll')}
          </Button>
        )}
      </div>

      <Accordion type="multiple" defaultValue={['fragrance', 'gender', 'price']} className="w-full">
        {/* Fragrance Type */}
        <AccordionItem value="fragrance">
          <AccordionTrigger>{t('filter.fragranceType')}</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {fragranceTypes.map((type) => (
                <div key={type.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`fragrance-${type.id}`}
                    checked={filters.fragranceType.includes(type.id)}
                    onCheckedChange={() => handleCheckboxChange('fragranceType', type.id)}
                  />
                  <Label htmlFor={`fragrance-${type.id}`} className="cursor-pointer">
                    {language === 'en' ? type.label : type.labelBn}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Gender */}
        <AccordionItem value="gender">
          <AccordionTrigger>{t('filter.gender')}</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {genders.map((gender) => (
                <div key={gender.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`gender-${gender.id}`}
                    checked={filters.gender.includes(gender.id)}
                    onCheckedChange={() => handleCheckboxChange('gender', gender.id)}
                  />
                  <Label htmlFor={`gender-${gender.id}`} className="cursor-pointer">
                    {language === 'en' ? gender.label : gender.labelBn}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Season */}
        <AccordionItem value="season">
          <AccordionTrigger>{t('filter.season')}</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {seasons.map((season) => (
                <div key={season.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`season-${season.id}`}
                    checked={filters.season.includes(season.id)}
                    onCheckedChange={() => handleCheckboxChange('season', season.id)}
                  />
                  <Label htmlFor={`season-${season.id}`} className="cursor-pointer">
                    {language === 'en' ? season.label : season.labelBn}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Price Range */}
        <AccordionItem value="price">
          <AccordionTrigger>{t('filter.priceRange')}</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <Slider
                value={filters.priceRange}
                min={0}
                max={maxPrice}
                step={100}
                onValueChange={(value) => onFilterChange({ ...filters, priceRange: value as [number, number] })}
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>৳{filters.priceRange[0]}</span>
                <span>৳{filters.priceRange[1]}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Product Tier */}
        <AccordionItem value="tier">
          <AccordionTrigger>Product Tier</AccordionTrigger>
          <AccordionContent>
            <div className="space-y-3">
              {tiers.map((tier) => (
                <div key={tier.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={`tier-${tier.id}`}
                    checked={filters.tier.includes(tier.id)}
                    onCheckedChange={() => handleCheckboxChange('tier', tier.id)}
                  />
                  <Label htmlFor={`tier-${tier.id}`} className="cursor-pointer">
                    {language === 'en' ? tier.label : tier.labelBn}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* UBAQ Originals */}
        <AccordionItem value="original">
          <AccordionTrigger>UBAQ Originals</AccordionTrigger>
          <AccordionContent>
            <RadioGroup
              value={filters.isOriginal === null ? 'all' : filters.isOriginal ? 'original' : 'non-original'}
              onValueChange={(value) => {
                const isOriginal = value === 'all' ? null : value === 'original'
                onFilterChange({ ...filters, isOriginal })
              }}
            >
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="all" id="original-all" />
                  <Label htmlFor="original-all">All Products</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="original" id="original-yes" />
                  <Label htmlFor="original-yes">UBAQ Originals Only</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="non-original" id="original-no" />
                  <Label htmlFor="original-no">Other Brands</Label>
                </div>
              </div>
            </RadioGroup>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
