import { Radio } from '@base-ui/react/radio'
import { RadioGroup } from '@base-ui/react/radio-group'
import { cn } from 'cn'

import { AccentColor } from '@/shared/api'
import { FormItem, useFormField } from '@/shared/ui'

import { LABEL_BASE_COLOR_MAP } from '../config/color-map'

export const LabelColorPicker = () => {
  const {
    field: { value, onChange }
  } = useFormField()

  return (
    <RadioGroup
      className='flex items-center gap-2'
      value={value}
      onValueChange={onChange}>
      {Object.values(AccentColor).map(color => (
        <FormItem key={color}>
          <Radio.Root
            value={color}
            className={cn(
              `focus-visible:styled-outline block size-6 cursor-pointer
              rounded-xl transition-transform data-checked:scale-125`,
              LABEL_BASE_COLOR_MAP[color]
            )}
          />
        </FormItem>
      ))}
    </RadioGroup>
  )
}
