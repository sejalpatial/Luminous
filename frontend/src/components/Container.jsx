export default function Container({ narrow = false, children }) {
  return (
    <div className="px-gutter">
      <div className={`mx-auto ${narrow ? 'max-w-2xl' : 'max-w-page'}`}>{children}</div>
    </div>
  )
}
