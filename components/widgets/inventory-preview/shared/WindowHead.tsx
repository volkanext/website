export default function WindowHead({ title }: { title: string }) {
  return (
    <div className="shot-bar">
      <span className="lights" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      <span>{title}</span>
    </div>
  )
}
