import type { SettingOption } from '@/entities/setting'

export const FIRST_DAY_WEEK_OPTIONS: SettingOption[] = [
  { value: 'sunday', label: 'Sunday' },
  { value: 'monday', label: 'Monday' }
] as const
