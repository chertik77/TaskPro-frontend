import type { SettingOption } from '@/entities/setting'

export const CARD_DENSITY_OPTIONS: SettingOption[] = [
  { value: 'comfortable', label: 'Comfortable' },
  { value: 'compact', label: 'Compact' }
] as const
