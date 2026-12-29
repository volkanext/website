export default function ApiPreview() {
  return (
    <svg
      className="pv-api"
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
    >
      <path d="M112 45C165 45 150 110 160 110" />
      <path d="M112 110H160" />
      <path d="M112 175C165 175 150 110 160 110" />
      <path d="M240 110C250 110 235 45 288 45" />
      <path d="M240 110H288" />
      <path d="M240 110C250 110 235 175 288 175" />
      {(
        [
          ['Pagos', 12, 25],
          ['WhatsApp', 12, 90],
          ['SUNAT', 12, 155],
          ['Correo', 288, 25],
          ['Mapas', 288, 90],
          ['ERP', 288, 155]
        ] as const
      ).map(([label, x, y]) => (
        <g key={label}>
          <rect x={x} y={y} width="100" height="40" rx="10" />
          <text x={x + 50} y={y + 25}>
            {label}
          </text>
        </g>
      ))}
      <rect className="hub" x="160" y="76" width="80" height="68" rx="16" />
      <text x="200" y="115">
        Tu API
      </text>
    </svg>
  )
}
