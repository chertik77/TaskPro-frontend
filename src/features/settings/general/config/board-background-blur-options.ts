import type { SettingOption } from '@/entities/setting'

export const BOARD_BACKGROUND_BLUR_OPTIONS: SettingOption[] = [
  { value: 'off', label: 'Off' },
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' }
] as const
