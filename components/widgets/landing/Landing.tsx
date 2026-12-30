import { SiteIcon } from '@/components/ui/SiteIcon'
import { CAL_DAYS } from './landing.data'

export default function Landing() {
  return (
    <div className="land-page">
      <div className="land-nav">
        <span className="shop-logo">
          <i aria-hidden="true" /> Café Volcán
        </span>
        <span className="links">
          <span>Carta</span>
          <span>Nosotros</span>
          <span>Local</span>
        </span>
        <span className="cta-mini">
          Reservar <SiteIcon name="arrow" />
        </span>
      </div>
      <div className="land">
        <div className="land-copy">
          <span className="eyebrow">
            <i aria-hidden="true" /> Landing de alta conversión
          </span>
          <h2>Reserva tu mesa y prueba café de altura.</h2>
          <p>
            Tostado en Arequipa, atención en barra y delivery en 30 minutos. Página pensada para
            convertir visitas en reservas confirmadas.
          </p>
          <div className="row">
            <span className="pill a">
              Reservar por WhatsApp <SiteIcon name="arrow" />
            </span>
            <span className="pill b">Ver carta</span>
          </div>
          <div className="metrics">
            <div>
              <b>4.8%</b>
              <small>Conversión</small>
            </div>
            <div>
              <b>1.9s</b>
              <small>Carga móvil</small>
            </div>
            <div>
              <b>+128</b>
              <small>Reservas / mes</small>
            </div>
          </div>
          <div className="land-social">
            <span className="avatars" aria-hidden="true">
              <span className="av av-fa">FA</span>
              <span className="av av-ap">AP</span>
              <span className="av av-rs">RS</span>
            </span>
            12 reservas confirmadas hoy
          </div>
        </div>
        <div className="book">
          <h3>
            Elige fecha y hora <span>Diciembre</span>
          </h3>
          <div className="cal" aria-hidden="true">
            {CAL_DAYS.map((day) => (
              <i
                key={day}
                className={[3, 9, 10, 23].includes(day) ? 'on' : day === 17 ? 'sel' : undefined}
              >
                {day}
              </i>
            ))}
          </div>
          <div className="slots">
            <span>09:00</span>
            <span className="on">11:30</span>
            <span>13:00</span>
            <span>16:30</span>
            <span>19:00</span>
          </div>
          <div className="go">Confirmar reserva</div>
        </div>
      </div>
      <div className="land-strip">
        <div>
          <b>4.8 / 5 en Google</b>
          <small>+320 reseñas reales</small>
        </div>
        <div>
          <b>Abierto hoy</b>
          <small>7:00 – 21:00 · Yanahuara</small>
        </div>
        <div>
          <b>1.9 s de carga</b>
          <small>Puntaje móvil 98/100</small>
        </div>
      </div>
    </div>
  )
}
