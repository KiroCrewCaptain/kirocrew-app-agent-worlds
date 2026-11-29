/**
 * A light stand-in for the host's `@kirocrew/app-sdk/ui`: the one component the
 * page uses, as a plain element with the role the host component renders. Its
 * dismiss control is a button named "Dismiss"; an offered agent hand-off is
 * marked on the element, since the hand-off's own text is the host's.
 */

export function ErrorNotice({
  message,
  testId,
  className,
  report,
  onDismiss,
  askAgent,
}: {
  message?: string | null
  variant?: 'block' | 'inline'
  className?: string
  testId?: string
  report?: unknown
  onDismiss?: () => void
  askAgent?: boolean
}) {
  if (!message) return null
  return (
    <div
      role="alert"
      data-testid={testId}
      className={className}
      data-report={report ? 'yes' : undefined}
      data-ask-agent={askAgent ? 'yes' : undefined}
    >
      {message}
      {onDismiss ? <button type="button" aria-label="Dismiss" onClick={onDismiss} /> : null}
    </div>
  )
}
