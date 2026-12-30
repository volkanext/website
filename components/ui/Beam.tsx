/** Borde de luz giratorio. Solo anima `rotate`, así que lo mueve la GPU sin repintar. */
export default function Beam() {
  return (
    <span className="beam" aria-hidden="true">
      <i />
    </span>
  )
}
