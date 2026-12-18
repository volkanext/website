import Link from 'next/link'
import Image from 'next/image'
import logoSmall from '@/public/logos/logoSmall.svg'

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Volkanext, ir al inicio">
      <span className="flex size-12 items-center justify-center rounded-xl bg-zinc-950 shadow-[0_6px_12px_rgba(0,0,0,0.18)]">
        <Image src={logoSmall} alt="" width={325} height={188} className="h-auto w-8" />
      </span>
      <span className="text-xl font-semibold tracking-tight text-zinc-900">
        Volka<span className="text-orange-600">next</span>
      </span>
    </Link>
  )
}
