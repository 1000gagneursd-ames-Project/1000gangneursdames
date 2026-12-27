import { useEffect } from 'react'
import { PublicLayout } from '../../components/layout/PublicLayout'
import { PartnersMarquee } from '../../components/layout/PartnersMarquee'
import { Hero } from './home/Hero'
import { Vision } from './home/Vision'
import { Pillars } from './home/Pillars'
import { Goal2030 } from './home/Goal2030'
import { Prayer } from './home/Prayer'
import { Support } from './home/Support'
import { Partnership } from './home/Partnership'
import { Missions } from './home/Missions'
import { JoinTeam } from './home/JoinTeam'
import { FinalCall } from './home/FinalCall'

export default function HomePage() {
  useEffect(() => {
    document.title = 'Accueil · 1 000 Gagneurs d’Âmes'
  }, [])

  return (
    <PublicLayout headerExtra={<PartnersMarquee />}>
      <Hero />
      <Vision />
      <Pillars />
      <Goal2030 />
      <Prayer />
      <Support />
      <Partnership />
      <Missions />
      <JoinTeam />
      <FinalCall />
    </PublicLayout>
  )
}
