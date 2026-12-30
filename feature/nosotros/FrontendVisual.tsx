const CHIPS = ['Todos', 'Web', 'Móvil', '+2']

export default function FrontendVisual() {
  return (
    <div className="visual" aria-hidden="true">
      <div className="kit kit-live">
        <div>
          <span className="k-btn k-primary">Comprar ahora</span>
          <span className="k-btn">Ver más</span>
          <span className="k-toggle">
            <i />
          </span>
        </div>
        <div className="k-input">
          <span className="k-typed">tucorreo@empresa.com</span>
          <i />
        </div>
        <div>
          {CHIPS.map((chip) => (
            <span className="k-chip" key={chip}>
              {chip}
            </span>
          ))}
        </div>
        <div className="k-devices">
          <span className="d1" />
          <span className="d2" />
          <span className="d3" />
          <em>Responsive en 3 tamaños</em>
        </div>
      </div>
    </div>
  )
}
