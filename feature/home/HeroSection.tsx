import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { SiteIcon } from '@/components/widgets/inventory-preview/InventoryPreview'

export default function HeroSection() {
  return (
    <>
      <Badge href="/servicios#modalidades" showDot={false} className="hero-badge">
        <i className="dot" aria-hidden="true" />
        <span className="badge-long">Estudio de software a medida · Arequipa, Perú</span>
        <span className="badge-short">Software a medida · Arequipa</span>
        <strong>
          Modalidades <SiteIcon name="arrow" />
        </strong>
      </Badge>

      <h1 className="hero-title" tabIndex={-1}>
        Dale a tu negocio el software <span>y diseño web que merece.</span>
      </h1>

      <p className="hero-sub">
        Diseñamos y construimos aplicaciones web, tiendas online, gestores de inventario y landings
        de alta conversión con React, Next.js y Node.js — hechos a la medida de cómo opera tu
        empresa.
      </p>

      <ul className="chips" aria-label="Tipos de solución">
        <li>SaaS</li>
        <li>Webs</li>
        <li>E-commerce</li>
        <li>Gestores</li>
        <li>IA</li>
      </ul>

      <div className="hero-actions">
        <Button href="/contacto" size="lg" showArrow>
          Cotizar mi proyecto
        </Button>
        <Button href="/servicios" variant="secondary" size="lg">
          Explorar servicios
        </Button>
      </div>

      <div className="proof">
        <div className="avatars" aria-hidden="true">
          <span className="av av-fa">FA</span>
          <span className="av av-ap">AP</span>
          <span className="av av-rs">RS</span>
          <span className="av av-cv">CV</span>
        </div>
        <div>
          <p className="proof-top">
            <span className="stars" aria-hidden="true">
              ★★★★★
            </span>{' '}
            Ingeniería directa sin intermediarios
          </p>
          <p className="proof-sub">
            Soluciones para comercio, operaciones, turismo y servicios en Perú
          </p>
        </div>
      </div>
    </>
  )
}
