import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { SiteIcon } from '@/components/widgets/InventoryPreview'

export default function HeroSection() {
  return (
    <>
      <Badge href="/servicios#modalidades" showDot={false}>
        <i className="dot" aria-hidden="true" />
        <span className="badge-long">Estudio de software a medida</span>
        <span className="badge-short">Software a medida · Arequipa</span>
        <strong>
          Modalidades <SiteIcon name="arrow" />
        </strong>
      </Badge>

      <h1
        className="hero-title mx-auto mt-6.5 max-w-[15em] text-[clamp(34px,4.55vw,66px)] font-bold tracking-[-0.035em] text-balance"
        tabIndex={-1}
      >
        Dale a tu negocio el software <span>y diseño web que merece.</span>
      </h1>

      <p className="hero-sub mx-auto mt-5 max-w-[40em] text-[clamp(15px,1.16vw,18px)] leading-[1.62] text-pretty text-(--muted)">
        Diseñamos y construimos aplicaciones web, tiendas online, gestores de inventario y landings
        de alta conversión con React, Next.js y Node.js — hechos a la medida de cómo opera tu
        empresa.
      </p>

      <ul
        className="chips mt-5.5 flex flex-wrap justify-center gap-2.25"
        aria-label="Tipos de solución"
      >
        <li>SaaS</li>
        <li>Webs</li>
        <li>E-commerce</li>
        <li>Gestores</li>
        <li>IA</li>
      </ul>

      <div className="hero-actions mt-7 flex flex-wrap justify-center gap-3.5">
        <Button href="/contacto" size="lg" showArrow>
          Cotizar mi proyecto
        </Button>
        <Button href="/servicios" variant="secondary" size="lg">
          Explorar servicios
        </Button>
      </div>

      <div className="proof mt-7.5 flex items-center justify-center gap-3.5 text-left">
        <div className="avatars flex" aria-hidden="true">
          <span className="av av-fa">FA</span>
          <span className="av av-ap">AP</span>
          <span className="av av-rs">RS</span>
          <span className="av av-cv">CV</span>
        </div>
        <div>
          <p className="proof-top flex items-center gap-2 text-[14px] font-semibold text-(--fg)">
            <span className="stars text-[12.5px] tracking-[1px] text-(--brand)" aria-hidden="true">
              ★★★★★
            </span>{' '}
            Ingeniería directa sin intermediarios
          </p>
          <p className="proof-sub text-[13.5px] text-(--muted)">
            Soluciones para comercio, operaciones, turismo y servicios en Perú
          </p>
        </div>
      </div>
    </>
  )
}
