const tones = {
  neutral: 'bg-sand text-charcoal',
  success: 'bg-panel text-success',
  error: 'bg-alert text-error',
}

export default function Badge({ tone = 'neutral', children }) {
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-control px-3 py-1 text-sm font-medium ${tones[tone]}`}>
      {children}
    </span>
  )
}
