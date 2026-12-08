import type { Ref } from 'react'

/** Points `ref` at `value`, for callback and object refs alike. */
export function setRef<T>(ref: Ref<T> | undefined, value: null | T) {
  if (typeof ref === 'function') ref(value)
  else if (ref != null) ref.current = value
}
