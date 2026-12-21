import AboutCta from '@/feature/nosotros/AboutCta'
import AboutIntro from '@/feature/nosotros/AboutIntro'
import TeamBento from '@/feature/nosotros/TeamBento'
import WorkProcess from '@/feature/nosotros/WorkProcess'

export default function Nosotros() {
  return (
    <article className="flex flex-1 flex-col pb-20">
      <AboutIntro />
      <TeamBento />
      <WorkProcess />
      <AboutCta />
    </article>
  )
}
