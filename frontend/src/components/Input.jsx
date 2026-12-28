import { useId } from 'react'

export default function Input({ label, hint, error, id, ...props }) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const messageId = fieldId + '-message'

  return (
    <div>
      <label htmlFor={fieldId} className="block text-sm font-medium">{label}</label>
      <input {...props} id={fieldId}
        aria-invalid={Boolean(error)}
        aria-describedby={error || hint ? messageId : undefined}
        className="mt-2 min-h-control w-full rounded-control border border-muted bg-ivory px-4
          placeholder:text-muted enabled:hover:border-forest disabled:bg-panel
          disabled:text-muted aria-invalid:border-error" />
      <p id={messageId} aria-live="polite"
        className={`mt-2 text-sm empty:hidden ${error ? 'text-error' : 'text-muted'}`}>
        {error || hint}
      </p>
    </div>
  )
}
