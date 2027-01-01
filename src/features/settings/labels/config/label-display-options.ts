import type { SettingOption } from '@/entities/setting'

export const LABEL_DISPLAY_OPTIONS: SettingOption[] = [
  { value: 'full', label: 'Full' },
  { value: 'compact', label: 'Compact' },
  { value: 'hidden', label: 'Hidden' }
] as const
