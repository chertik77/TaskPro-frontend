import type { SettingOption } from '@/entities/setting'

export const ENABLE_ANIMATIONS_OPTIONS: SettingOption[] = [
  { value: 'system', label: 'System' },
  { value: 'on', label: 'On' },
  { value: 'off', label: 'Off' }
] as const
