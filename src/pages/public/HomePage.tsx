import { useEffect } from 'react'
import { PublicLayout } from '../../components/layout/PublicLayout'
import { Hero } from './home/Hero'
import { Pillars } from './home/Pillars'
import { Goal2030 } from './home/Goal2030'
import { Prayer } from './home/Prayer'
import { Missions } from './home/Missions'
import { JoinTeam } from './home/JoinTeam'
import { FinalCall } from './home/FinalCall'

export default function HomePage() {
  useEffect(() => {
    document.title = 'Accueil · 1 000 Gagneurs d’Âmes'
  }, [])

  return (
    <PublicLayout>
      <Hero />
      <Pillars />
      <Goal2030 />
      <Prayer />
      <Missions />
      <JoinTeam />
      <FinalCall />
    </PublicLayout>
  )
}
