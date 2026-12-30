import { SiteIcon } from '@/components/ui/SiteIcon'
import { INV_ALERTS, INV_BARS, INV_ROWS } from './inventory.data'

export default function Inventory() {
  return (
    <div className="inv">
      <div className="inv-head">
        <div>
          <h3>Inventario · Almacén Pro</h3>
          <p>1,284 SKU · 3 sucursales · actualizado hace 2 min</p>
        </div>
        <span className="search">
          <SiteIcon name="search" /> Buscar producto…
        </span>
      </div>
      <div className="inv-grid">
        <article className="kpi">
          <div className="k-head">
            <small>Valorizado</small>
            <span className="tag">↗ +6.2%</span>
          </div>
          <b>S/ 84,320</b>
          <em>Stock total al costo</em>
        </article>
        <article className="kpi">
          <div className="k-head">
            <small>Por reponer</small>
            <span className="tag down">18 SKU</span>
          </div>
          <b>18</b>
          <em>Bajo el stock mínimo</em>
        </article>
        <article className="kpi">
          <div className="k-head">
            <small>Rotación</small>
            <span className="tag">↗ +2.4%</span>
          </div>
          <b>4.8×</b>
          <em>Salidas del último mes</em>
        </article>
      </div>
      <div className="inv-table">
        <div className="th">
          <span>Producto</span>
          <span>SKU</span>
          <span>Stock</span>
          <span>Estado</span>
        </div>
        {INV_ROWS.map((row) => (
          <div className="tr" key={row.sku}>
            <span>
              <b>{row.name}</b>
              <small>{row.category}</small>
            </span>
            <span>{row.sku}</span>
            <span>{row.stock}</span>
            <span className={`pill-s ${row.tone}`}>{row.status}</span>
          </div>
        ))}
      </div>

      <div className="inv-extra">
        <div className="card-mini">
          <h5>
            Movimientos por sucursal <span>Últimos 6 meses</span>
          </h5>
          <div className="bars" aria-hidden="true">
            {INV_BARS.map((height, index) => (
              <i key={index} style={{ height: `${height}%` }} />
            ))}
          </div>
          <div className="mini-foot">
            <span>Cercado</span>
            <span>Yanahuara</span>
            <span>Paucarpata</span>
          </div>
        </div>
        <div className="card-mini">
          <h5>
            Reposición sugerida <span>3 alertas</span>
          </h5>
          <ul className="alerts">
            {INV_ALERTS.map(([tone, label, units]) => (
              <li key={label}>
                <i className={tone} aria-hidden="true" /> {label} <b>{units}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
