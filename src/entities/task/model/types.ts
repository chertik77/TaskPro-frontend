import type { TaskSearchSchema } from './contract'

type TaskFilterKey = keyof TaskSearchSchema

export type TaskArrayFilterKey = {
  [K in TaskFilterKey]: TaskSearchSchema[K] extends readonly unknown[]
    ? K
    : never
}[TaskFilterKey]
