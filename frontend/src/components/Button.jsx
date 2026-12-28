const variants = {
  primary: 'bg-forest text-ivory enabled:hover:bg-charcoal',
  secondary: 'border border-forest text-forest enabled:hover:bg-panel',
}

export default function Button({ variant = 'primary', type = 'button', children, ...props }) {
  return (
    <button type={type} {...props}
      className={`inline-flex min-h-control items-center justify-center gap-2 rounded-control
        px-5 py-2 text-sm font-medium enabled:cursor-pointer motion-safe:transition-colors
        enabled:active:bg-charcoal enabled:active:text-ivory disabled:bg-panel disabled:text-muted
        ${variants[variant]}`}>
      {children}
    </button>
  )
}
