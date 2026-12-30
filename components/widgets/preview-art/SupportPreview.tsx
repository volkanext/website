import { times } from './parts'

export default function SupportPreview() {
  return (
    <div className="pv-up">
      {(
        [
          ['Sitio web', 'En línea', 17],
          ['Base de datos', 'En línea', -1],
          ['Copias de seguridad', 'Al día', -1]
        ] as const
      ).map(([label, status, highlight]) => (
        <p key={label}>
          {label}
          <span>{status}</span>
          <small>
            {times(30, (i) => (
              <i key={i} className={i === highlight ? 'w' : undefined} />
            ))}
          </small>
        </p>
      ))}
    </div>
  )
}
