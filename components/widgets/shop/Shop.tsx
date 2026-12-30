import { SiteIcon } from '@/components/ui/SiteIcon'
import { SHOP_PRODUCTS } from './shop.data'

export default function Shop() {
  return (
    <div className="shop">
      <div className="shop-nav">
        <span className="shop-logo">
          <i aria-hidden="true" /> Volkan Store
        </span>
        <span className="links">
          <span>Novedades</span>
          <span>Casacas</span>
          <span>Accesorios</span>
        </span>
        <span className="cart">
          <SiteIcon name="cart" /> S/ 240.00
        </span>
      </div>
      <div className="shop-body">
        <div className="shop-hero">
          <div>
            <h2>Viste tu esencia: colección andina hecha a mano.</h2>
            <p>Prendas de algodón peruano con envío a todo el país y pago con Yape o tarjeta.</p>
            <span className="pill">
              Comprar ahora <SiteIcon name="arrow" />
            </span>
          </div>
          <div className="art" aria-hidden="true" />
        </div>
        <div className="prod-grid">
          {SHOP_PRODUCTS.map((prod) => (
            <article className="prod" key={prod.title}>
              <div className="thumb" aria-hidden="true" />
              <div className="info">
                <b>{prod.title}</b>
                <small>{prod.sub}</small>
                <div className="price">
                  {prod.price} <span>Añadir</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="benefits">
          <div>
            <b>Envío 24–48 h</b>
            <small>A todo el Perú</small>
          </div>
          <div>
            <b>Pago con Yape</b>
            <small>o tarjeta de crédito</small>
          </div>
          <div>
            <b>Cambios gratis</b>
            <small>Hasta 30 días</small>
          </div>
        </div>
      </div>
    </div>
  )
}
