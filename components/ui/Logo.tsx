import Link from 'next/link'
import Image from 'next/image'
import logoSmall from '@/public/logos/logoSmall.svg'

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label="Volkanext, ir al inicio">
      <span className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-[#141416] shadow-[0_0_22px_rgba(249,115,22,0.16)]">
        <Image src={logoSmall} alt="" width={325} height={188} className="h-auto w-7" />
      </span>
      <span className="text-xl font-bold tracking-tight text-white">
        VOLKANE<span className="text-orange-400">XT</span>
      </span>
    </Link>
  )
}
