export default function Card({ variant = 'paper', children }) {
  const surface = variant === 'soft' ? 'bg-panel' : 'border border-sand bg-ivory shadow-paper'
  return <div className={`p-6 sm:p-8 ${surface}`}>{children}</div>
}
