import Link from 'next/link'

export default function Logo() {
  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3 no-underline"
      aria-label="Volkanext, ir al inicio"
    >
      <span className="grid h-10.75 w-10.75 place-items-center rounded-[11px] border border-white/12 bg-[#131316]">
        <svg viewBox="30 48 270 154" aria-hidden="true" className="h-4.5 w-7.5">
          <defs>
            <linearGradient id="logoOrange" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#F58A22" />
              <stop offset="1" stopColor="#E07018" />
            </linearGradient>
          </defs>
          <polygon
            fill="url(#logoOrange)"
            points="173.8,57.2 37,186.5 121.2,126.8 122,131.5 105,156.5 171.8,91.5"
          />
          <polygon fill="#B01828" points="174.2,56 170.5,94 233.5,126.8" />
          <polygon fill="#FFFFFF" points="82,194.2 291.8,194.5 248.5,147 177.5,109 227.5,175" />
        </svg>
      </span>
      <span className="[font-family:var(--font-display),sans-serif] text-[22px] leading-none font-bold tracking-[-0.02em]">
        VOLKA<b className="font-bold text-(--brand)">NEXT</b>
      </span>
    </Link>
  )
}
