/** The status a component shows, which sets its accent color. */
export type Intent = 'default' | 'error' | 'info' | 'success' | 'warning'

/** An intent's class, written out so Tailwind finds it in the built JS. */
export function intentClass(intent: Intent | undefined): string | undefined {
  return intent === undefined ? undefined : INTENT_CLASSES[intent]
}

const INTENT_CLASSES = {
  default: '',
  error: 'error',
  info: 'info',
  success: 'success',
  warning: 'warning',
} satisfies Record<Intent, string>
