import type { SettingOption } from '@/entities/setting'

export const THEME_OPTIONS: SettingOption[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' }
] as const
