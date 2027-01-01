import type { SettingOption } from '@/entities/setting'

export const FONT_SIZE_OPTIONS: SettingOption[] = [
  { value: 'small', label: 'Small' },
  { value: 'medium', label: 'Medium' },
  { value: 'large', label: 'Large' }
] as const
